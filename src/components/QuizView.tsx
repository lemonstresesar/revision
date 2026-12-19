import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuizQuestion, RevisionProgress, SessionTag, UEId } from '../types/revision';
import { ALL_SUBJECTS, QUIZ_QUESTIONS } from '../data/quizzesAndCards';

interface QuizViewProps {
  initialSubjectCode: string | null;
  progress: RevisionProgress;
  onAnswerQuestion: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  onClearInitialSubject: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  initialSubjectCode,
  progress,
  onAnswerQuestion,
  onClearInitialSubject,
}) => {
  const [ueFilter, setUeFilter] = useState<UEId | 'all'>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>(initialSubjectCode ?? 'all');
  const [sessionFilter, setSessionFilter] = useState<'all' | SessionTag>('all');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionAnswered, setSessionAnswered] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (initialSubjectCode) {
      setSubjectFilter(initialSubjectCode);
      setUeFilter('all');
      setIndex(0);
      setSelected(null);
      setSessionCorrect(0);
      setSessionAnswered(0);
      setStreak(0);
      setFinished(false);
      onClearInitialSubject();
    }
  }, [initialSubjectCode, onClearInitialSubject]);

  const pool = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      if (ueFilter !== 'all' && q.ueId !== ueFilter) return false;
      if (subjectFilter !== 'all' && q.subjectCode !== subjectFilter) return false;
      if (sessionFilter !== 'all' && q.session !== sessionFilter && q.session !== 'LES DEUX') return false;
      return true;
    });
  }, [ueFilter, subjectFilter, sessionFilter]);

  const resetRun = (newUe?: UEId | 'all', newSubject?: string, newSession?: 'all' | SessionTag) => {
    if (newUe !== undefined) setUeFilter(newUe);
    if (newSubject !== undefined) setSubjectFilter(newSubject);
    if (newSession !== undefined) setSessionFilter(newSession);
    setIndex(0);
    setSelected(null);
    setSessionCorrect(0);
    setSessionAnswered(0);
    setStreak(0);
    setFinished(false);
  };

  const current: QuizQuestion | undefined = pool[index];

  const handleSelect = (optIdx: number) => {
    if (!current || selected !== null) return;
    const isCorrect = optIdx === current.correctIndex;
    setSelected(optIdx);
    setSessionAnswered((n) => n + 1);
    if (isCorrect) {
      setSessionCorrect((n) => n + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
    onAnswerQuestion(current.id, optIdx, isCorrect);
  };

  const handleNext = () => {
    if (index + 1 >= pool.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (!current || finished) return;
      if (selected === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < current.options.length) {
          handleSelect(idx);
        }
      } else if (selected !== null && e.key === 'Enter') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const totalAnsweredHistory = Object.keys(progress.quizAnswers).length;
  const totalCorrectHistory = Object.values(progress.quizAnswers).filter((a) => a.isCorrect).length;

  return (
    <div className="space-y-7 max-w-4xl mx-auto animate-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Entraînement QCM
          </h1>
          <p className="text-sm text-slate-600">
            {QUIZ_QUESTIONS.length} questions issues des examens SN et Rattrapage · Historique global :{' '}
            <span className="font-mono tabular-nums font-semibold text-slate-900">
              {totalCorrectHistory}/{totalAnsweredHistory}
            </span>{' '}
            bonnes réponses.
          </p>
        </div>
        {streak >= 2 && !finished && (
          <div className="animate-pop inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <Flame className="h-4 w-4" />
            Série de {streak} bonnes réponses
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl">
          {[
            { id: 'all', label: 'Toutes' },
            { id: 'ue31', label: 'UE 31' },
            { id: 'ue32', label: 'UE 32' },
            { id: 'ue33', label: 'UE 33' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => resetRun(tab.id as UEId | 'all', 'all', sessionFilter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap cursor-pointer ${
                ueFilter === tab.id && subjectFilter === 'all'
                  ? 'bg-white text-blue-600 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <label className="text-xs text-slate-500">
          <span className="sr-only">Filtrer par matière</span>
          <select
            value={subjectFilter}
            onChange={(e) => resetRun('all', e.target.value, sessionFilter)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:border-blue-400 cursor-pointer max-w-[260px] sm:max-w-sm"
          >
            <option value="all">Toutes les matières</option>
            {ALL_SUBJECTS.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} — {s.title}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl">
          {(['all', 'SN', 'RAT'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => resetRun(ueFilter, subjectFilter, s)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap cursor-pointer ${
                sessionFilter === s
                  ? 'bg-white text-blue-600 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {s === 'all' ? 'SN + RAT' : s}
            </button>
          ))}
        </div>
      </div>

      {pool.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
          <p className="text-sm text-slate-600">
            Aucune question ne correspond à cette combinaison de filtres.
          </p>
          <button
            type="button"
            onClick={() => resetRun('all', 'all', 'all')}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : finished ? (
        <div className="animate-pop rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-5 shadow-xs">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900">
              Série terminée
            </h2>
            <p className="text-sm text-slate-600">
              Score obtenu :{' '}
              <strong className="font-mono tabular-nums text-slate-900">
                {sessionCorrect} / {sessionAnswered}
              </strong>{' '}
              ({Math.round((sessionCorrect / Math.max(1, sessionAnswered)) * 100)} %)
            </p>
          </div>
          <button
            type="button"
            onClick={() => resetRun()}
            className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Recommencer cette série
          </button>
        </div>
      ) : (
        current && (
          <div key={current.id} className="animate-enter rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center gap-2 font-mono">
                <span className="font-semibold text-blue-600">{current.subjectCode}</span>
                <span aria-hidden="true">·</span>
                <span>{current.session}</span>
              </div>
              <span className="font-mono tabular-nums">
                Question {index + 1} / {pool.length} · Score {sessionCorrect}/{sessionAnswered}
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-600 transition-transform origin-left duration-300"
                style={{ transform: `scaleX(${(index + 1) / pool.length})` }}
              />
            </div>

            <h2 className="text-lg sm:text-xl font-bold leading-snug text-slate-900">
              {current.question}
            </h2>

            <div className="space-y-2.5">
              {current.options.map((opt, optIdx) => {
                const isPicked = selected === optIdx;
                const isAnswer = optIdx === current.correctIndex;
                let styleClass =
                  'border-slate-200 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/40 text-slate-800';

                if (selected !== null) {
                  if (isAnswer) {
                    styleClass = 'border-emerald-400 bg-emerald-50 text-emerald-950';
                  } else if (isPicked) {
                    styleClass = 'border-rose-300 bg-rose-50 text-rose-950';
                  } else {
                    styleClass = 'border-slate-100 bg-slate-50/50 text-slate-400';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={selected !== null}
                    onClick={() => handleSelect(optIdx)}
                    className={`w-full min-h-[50px] text-left rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <span className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold mt-0.5 text-slate-500">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </span>
                    {selected !== null && isAnswer && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                        <CheckCircle2 className="h-4 w-4" />
                        Exact
                      </span>
                    )}
                    {selected !== null && isPicked && !isAnswer && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                        <XCircle className="h-4 w-4" />
                        Incorrect
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {selected === null ? (
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Astuce clavier : appuyez sur 1 à 4 pour répondre, puis Entrée pour passer à la suite.
              </p>
            ) : (
              <div className="animate-pop space-y-4 pt-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <div className="text-xs font-semibold text-slate-700">
                    Explication détaillée
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {current.explanation}
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
                  >
                    {index + 1 >= pool.length ? 'Voir le bilan' : 'Question suivante'}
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
