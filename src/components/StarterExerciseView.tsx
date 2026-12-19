import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { RevisionProgress, StarterExercise, Subject } from '../types/revision';
import { ALL_SUBJECTS } from '../data/quizzesAndCards';
import { getStarterExercisesForSubject, STARTER_EXERCISES } from '../data/starterExercises';
import { checkStarterAnswer } from '../utils/starterCheck';

interface StarterExerciseViewProps {
  subjectCode: string | null;
  progress: RevisionProgress;
  onSelectSubject: (code: string) => void;
  onCompleteStarter: (subjectCode: string, score: number, total: number) => void;
  onOpenCourse: (subjectCode: string) => void;
  onOpenQuiz: (subjectCode: string) => void;
  onBackHome: () => void;
}

export const StarterExerciseView: React.FC<StarterExerciseViewProps> = ({
  subjectCode,
  progress,
  onSelectSubject,
  onCompleteStarter,
  onOpenCourse,
  onOpenQuiz,
  onBackHome,
}) => {
  const activeCode = subjectCode ?? progress.lastSubjectCode ?? 'GI 311';
  const subject: Subject = ALL_SUBJECTS.find((s) => s.code === activeCode) ?? ALL_SUBJECTS[0];

  const exercises = useMemo<StarterExercise[]>(() => {
    const found = getStarterExercisesForSubject(subject.code);
    return found.length > 0 ? found : STARTER_EXERCISES.slice(0, 3);
  }, [subject.code]);

  const [step, setStep] = useState(0);
  const [choiceVal, setChoiceVal] = useState<number | null>(null);
  const [textVal, setTextVal] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setStep(0);
    setChoiceVal(null);
    setTextVal('');
    setSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
    setResults([]);
    setFinished(false);
  }, [subject.code]);

  const current = exercises[step];

  const handleValidateChoice = (idx: number) => {
    if (submitted || !current) return;
    const ok = checkStarterAnswer(current, idx);
    setChoiceVal(idx);
    setIsCorrect(ok);
    setSubmitted(true);
    setResults((prev) => [...prev, ok]);
  };

  const handleValidateInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted || !current || !textVal.trim()) return;
    const ok = checkStarterAnswer(current, textVal);
    setIsCorrect(ok);
    setSubmitted(true);
    setResults((prev) => [...prev, ok]);
  };

  const handleNext = () => {
    if (step + 1 >= exercises.length) {
      const score = results.filter(Boolean).length;
      setFinished(true);
      onCompleteStarter(subject.code, score, exercises.length);
      return;
    }
    setStep((s) => s + 1);
    setChoiceVal(null);
    setTextVal('');
    setSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
  };

  const handleRestart = () => {
    setStep(0);
    setChoiceVal(null);
    setTextVal('');
    setSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
    setResults([]);
    setFinished(false);
  };

  const score = results.filter(Boolean).length;
  const pct = exercises.length > 0 ? Math.round((score / exercises.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top breadcrumb + quick subject switch (Jakob's Law + low friction) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Changer de matière
        </button>

        <label className="text-xs text-slate-500">
          <span className="sr-only">Matière</span>
          <select
            value={subject.code}
            onChange={(e) => onSelectSubject(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 focus:border-blue-500 focus:outline-none cursor-pointer"
          >
            {ALL_SUBJECTS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.shortTitle}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Header */}
      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-blue-700">
          Exercice de démarrage · {subject.code}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {subject.title}
        </h1>
        <p className="text-sm text-slate-600">
          3 questions courtes pour évaluer vos réflexes avant d’ouvrir le cours.
        </p>
      </div>

      {finished ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 space-y-7 shadow-xs">
          <div className="text-center space-y-3">
            <div className={`mx-auto h-14 w-14 rounded-2xl flex items-center justify-center ${
              score === exercises.length
                ? 'bg-emerald-50 text-emerald-600'
                : score > 0
                ? 'bg-blue-50 text-blue-600'
                : 'bg-amber-50 text-amber-600'
            }`}>
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              {score === exercises.length
                ? 'Excellent démarrage !'
                : score >= 2
                ? 'Bon échauffement !'
                : 'Parfait pour cibler vos révisions'}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Score obtenu :{' '}
              <strong className="font-mono tabular-nums text-slate-900">
                {score} / {exercises.length}
              </strong>{' '}
              ({pct} %) sur <strong className="text-slate-800">{subject.code}</strong>.
              {score < exercises.length
                ? ' Consultez la fiche ci-dessous pour renforcer les points manqués.'
                : ' Vous maîtrisez déjà les bases clés, passez directement au QCM ou au labo.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenCourse(subject.code)}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Lire le cours {subject.code}
            </button>
            <button
              type="button"
              onClick={() => onOpenQuiz(subject.code)}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4" />
              Continuer en QCM
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Refaire cet exercice
            </button>
            {subject.hasLab && (
              <button
                type="button"
                onClick={() => onOpenCourse(subject.code)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:underline cursor-pointer"
              >
                <FlaskConical className="h-3.5 w-3.5" />
                Laboratoire interactif disponible dans la fiche
              </button>
            )}
          </div>
        </div>
      ) : (
        current && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
            {/* Goal-Gradient Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium text-slate-700">
                  Exercice {step + 1} sur {exercises.length}
                </span>
                <span className="font-mono tabular-nums">
                  Score provisoire : {score}/{results.length}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${((step + (submitted ? 1 : 0)) / exercises.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Prompt */}
            <div className="space-y-3">
              <div className="text-xs font-medium text-slate-500">
                {current.kind === 'choice'
                  ? 'Choisissez la bonne réponse'
                  : current.kind === 'number'
                  ? 'Calculez puis saisissez le résultat'
                  : 'Complétez la réponse attendue'}
              </div>
              <h2 className="text-lg sm:text-xl font-semibold leading-snug text-slate-900">
                {current.prompt}
              </h2>

              {!submitted && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {showHint ? 'Masquer l’indice' : 'Besoin d’un indice ?'}
                  </button>
                  {showHint && (
                    <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900">
                      {current.hint}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Interaction zone — Fitts's Law generous touch targets */}
            {current.kind === 'choice' && current.options ? (
              <div className="space-y-2.5">
                {current.options.map((opt, idx) => {
                  const picked = choiceVal === idx;
                  const right = idx === current.correctIndex;
                  let cls =
                    'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                  if (submitted) {
                    if (right) {
                      cls = 'border-emerald-400 bg-emerald-50 text-emerald-950';
                    } else if (picked) {
                      cls = 'border-rose-300 bg-rose-50 text-rose-950';
                    } else {
                      cls = 'border-slate-100 bg-slate-50 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleValidateChoice(idx)}
                      className={`w-full min-h-[48px] text-left rounded-xl border px-4 py-3 text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold text-slate-500 mt-0.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{opt}</span>
                      </span>
                      {submitted && right && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      )}
                      {submitted && picked && !right && (
                        <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <form onSubmit={handleValidateInput} className="space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      inputMode={current.kind === 'number' ? 'decimal' : 'text'}
                      value={textVal}
                      disabled={submitted}
                      onChange={(e) => setTextVal(e.target.value)}
                      placeholder={current.placeholder ?? 'Votre réponse...'}
                      className={`w-full min-h-[48px] rounded-xl border px-4 py-3 text-base font-mono transition-colors focus:outline-none ${
                        submitted
                          ? isCorrect
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                            : 'border-rose-300 bg-rose-50 text-rose-950'
                          : 'border-slate-300 bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                      }`}
                    />
                    {current.unit && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 pointer-events-none">
                        {current.unit}
                      </span>
                    )}
                  </div>
                  {!submitted && (
                    <button
                      type="submit"
                      disabled={!textVal.trim()}
                      className="min-h-[48px] rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      Vérifier
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Instant Feedback & Next */}
            {submitted && (
              <div className="space-y-4 pt-1">
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50'
                      : 'border-amber-200 bg-amber-50'
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${
                      isCorrect ? 'text-emerald-800' : 'text-amber-900'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        Exact ! Bien joué
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" />
                        {current.kind === 'number' && current.numericAnswer !== undefined
                          ? `Réponse attendue : ${current.numericAnswer.toLocaleString('fr-FR')}${current.unit ? ` ${current.unit}` : ''}`
                          : current.kind === 'text' && current.acceptedAnswers
                          ? `Réponse attendue : ${current.acceptedAnswers[0]}`
                          : 'Pas tout à fait — voici l’explication'}
                      </>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {current.explanation}
                  </p>
                  {current.correctedPdfNote && (
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-900 pt-1">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      {current.correctedPdfNote}
                    </p>
                  )}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    {step + 1 >= exercises.length ? 'Voir mon bilan' : 'Question suivante'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
};
