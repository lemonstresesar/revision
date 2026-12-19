import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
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
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setStep(0);
    setChoiceVal(null);
    setTextVal('');
    setSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
    setResults([]);
    setStreak(0);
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
    setStreak((s) => (ok ? s + 1 : 0));
  };

  const handleValidateInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted || !current || !textVal.trim()) return;
    const ok = checkStarterAnswer(current, textVal);
    setIsCorrect(ok);
    setSubmitted(true);
    setResults((prev) => [...prev, ok]);
    setStreak((s) => (ok ? s + 1 : 0));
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
    setStreak(0);
    setFinished(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (!current || finished) return;
      if (!submitted && current.kind === 'choice' && current.options && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < current.options.length) {
          handleValidateChoice(idx);
        }
      } else if (submitted && e.key === 'Enter') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const score = results.filter(Boolean).length;
  const pct = exercises.length > 0 ? Math.round((score / exercises.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-enter">
      {/* Top navigation & subject switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Changer de matière
        </button>

        <label className="text-xs text-slate-500">
          <span className="sr-only">Matière</span>
          <select
            value={subject.code}
            onChange={(e) => onSelectSubject(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:border-blue-400 focus:border-blue-500 focus:outline-none cursor-pointer max-w-[260px] sm:max-w-sm"
          >
            {ALL_SUBJECTS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs font-semibold text-blue-600 font-mono">
            Mise en route · {subject.code}
          </div>
          {streak >= 2 && !finished && (
            <div className="animate-pop inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <Flame className="h-3.5 w-3.5" />
              Série de {streak}
            </div>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          {subject.title}
        </h1>
        <p className="text-sm text-slate-600">
          Trois questions ciblées pour réveiller vos automatismes avant d’ouvrir le cours.
        </p>
      </div>

      {finished ? (
        <div className="animate-pop rounded-2xl border border-slate-200 bg-white p-7 sm:p-10 space-y-7 shadow-xs">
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
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {score === exercises.length
                ? 'Tout juste, vous êtes bien lancé !'
                : score >= 2
                ? 'Beau début de séance !'
                : 'Votre échauffement est noté'}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Vous avez obtenu{' '}
              <strong className="font-mono tabular-nums text-slate-900">
                {score} / {exercises.length}
              </strong>{' '}
              ({pct} %) en <strong className="text-slate-800">{subject.title}</strong>.
              {score < exercises.length
                ? ' Ouvrez le cours ci-dessous pour consolider les notions clés.'
                : ' Les bases sont en place : vous pouvez passer au QCM d’examen ou au laboratoire.'}
            </p>
          </div>

          {/* Question-by-question mini recap */}
          <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
            {exercises.map((ex, i) => {
              const ok = results[i];
              return (
                <div
                  key={ex.id}
                  className={`rounded-xl border px-3 py-2 text-center text-xs font-medium ${
                    ok
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  Question {i + 1} · {ok ? 'Réussie' : 'À revoir'}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenCourse(subject.code)}
              className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              Ouvrir le cours {subject.code}
            </button>
            <button
              type="button"
              onClick={() => onOpenQuiz(subject.code)}
              className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4 text-blue-600" />
              Continuer en QCM
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-600 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Refaire ces questions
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
          <div key={current.id} className="animate-enter rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
            {/* Step trail + smooth progress track */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {exercises.map((ex, i) => {
                    const res = results[i];
                    const isActive = i === step;
                    return (
                      <span
                        key={ex.id}
                        className={`h-7 w-7 rounded-full text-xs font-mono font-semibold flex items-center justify-center transition-colors ${
                          res === true
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : res === false
                            ? 'bg-amber-50 text-amber-800 border border-amber-300'
                            : isActive
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {i + 1}
                      </span>
                    );
                  })}
                  <span className="ml-1 text-xs font-medium text-slate-600">
                    Question {step + 1} sur {exercises.length}
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {score}/{results.length} juste{score > 1 ? 's' : ''}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 transition-transform origin-left duration-300"
                  style={{ transform: `scaleX(${(step + (submitted ? 1 : 0.35)) / exercises.length})` }}
                />
              </div>
            </div>

            {/* Prompt */}
            <div className="space-y-3">
              <div className="text-xs font-medium text-slate-500">
                {current.kind === 'choice'
                  ? 'Sélectionnez la proposition exacte'
                  : current.kind === 'number'
                  ? 'Calculez puis entrez votre valeur'
                  : 'Écrivez la réponse attendue'}
              </div>
              <h2 className="text-lg sm:text-xl font-bold leading-snug text-slate-900">
                {current.prompt}
              </h2>

              {!submitted && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {showHint ? 'Masquer l’indice' : 'Besoin d’un indice ?'}
                  </button>
                  {showHint && (
                    <p className="animate-pop mt-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
                      {current.hint}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Interaction zone */}
            {current.kind === 'choice' && current.options ? (
              <div className="space-y-2.5">
                {current.options.map((opt, idx) => {
                  const picked = choiceVal === idx;
                  const right = idx === current.correctIndex;
                  let cls =
                    'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                  if (submitted) {
                    if (right) {
                      cls = 'border-emerald-400 bg-emerald-50 text-emerald-950';
                    } else if (picked) {
                      cls = 'border-rose-300 bg-rose-50 text-rose-950';
                    } else {
                      cls = 'border-slate-100 bg-slate-50/50 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleValidateChoice(idx)}
                      className={`w-full min-h-[50px] text-left rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cls}`}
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
                {!submitted && (
                  <p className="text-[11px] text-slate-400 hidden sm:block pt-1">
                    Raccourci clavier : touches 1 à 4 pour répondre, puis Entrée pour continuer.
                  </p>
                )}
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
                      placeholder={current.placeholder ?? 'Votre réponse'}
                      className={`w-full min-h-[50px] rounded-xl border px-4 py-3 text-base font-mono transition-colors focus:outline-none ${
                        submitted
                          ? isCorrect
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                            : 'border-rose-300 bg-rose-50 text-rose-950'
                          : 'border-slate-300 bg-slate-50 text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100'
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
                      className="min-h-[50px] rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      Valider
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Feedback & Next */}
            {submitted && (
              <div className="animate-pop space-y-4 pt-1">
                <div
                  className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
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
                        Exact !
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" />
                        {current.kind === 'number' && current.numericAnswer !== undefined
                          ? `Réponse attendue : ${current.numericAnswer.toLocaleString('fr-FR')}${current.unit ? ` ${current.unit}` : ''}`
                          : current.kind === 'text' && current.acceptedAnswers
                          ? `Réponse attendue : ${current.acceptedAnswers[0]}`
                          : 'Pas tout à fait'}
                      </>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {current.explanation}
                  </p>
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
