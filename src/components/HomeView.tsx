import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Layers,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import {
  NavView,
  RevisionProgress,
  Subject,
  UE,
  UEId,
} from '../types/revision';
import {
  ALL_SUBJECTS,
  INITIAL_FLASHCARDS,
  QUIZ_QUESTIONS,
} from '../data/quizzesAndCards';
import { PWAInstallButton } from './PWAControls';

interface HomeViewProps {
  ues: UE[];
  progress: RevisionProgress;
  onNavigate: (view: NavView) => void;
  onStartStarter: (subjectCode: string) => void;
  onOpenSubject: (code: string) => void;
  onStartSubjectQuiz: (code: string) => void;
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 18) return 'Bonsoir';
  if (hour >= 12) return 'Bon après-midi';
  return 'Bonjour';
}

export const HomeView: React.FC<HomeViewProps> = ({
  ues,
  progress,
  onNavigate,
  onStartStarter,
  onOpenSubject,
  onStartSubjectQuiz,
}) => {
  const [selectedUE, setSelectedUE] = useState<'all' | UEId>('all');
  const [pickedSubject, setPickedSubject] = useState<Subject | null>(null);

  const visibleGroups = useMemo(() => {
    const filteredUes = selectedUE === 'all' ? ues : ues.filter((u) => u.id === selectedUE);
    return filteredUes.map((ue) => ({
      ue,
      subjects: ALL_SUBJECTS.filter((s) => s.ueId === ue.id),
    }));
  }, [ues, selectedUE]);

  const totalSections = ALL_SUBJECTS.reduce((sum, s) => sum + s.sections.length, 0);
  const completedSections = Object.values(progress.completedSections).filter(Boolean).length;
  const completedStarters = Object.keys(progress.starterScores).length;
  const quizEntries = Object.values(progress.quizAnswers);
  const quizCorrect = quizEntries.filter((q) => q.isCorrect).length;
  const allCards = [...INITIAL_FLASHCARDS, ...progress.customCards];
  const masteredCards = allCards.filter((c) => progress.cardStatuses[c.id] === 'mastered').length;
  const hasAnyProgress = completedSections > 0 || completedStarters > 0 || quizEntries.length > 0;

  const overallRatio =
    (completedStarters / Math.max(1, ALL_SUBJECTS.length) +
      completedSections / Math.max(1, totalSections) +
      quizCorrect / Math.max(1, QUIZ_QUESTIONS.length) +
      masteredCards / Math.max(1, allCards.length)) /
    4;
  const overallPct = Math.round(overallRatio * 100);
  const ringCircumference = 2 * Math.PI * 28;
  const ringOffset = ringCircumference * (1 - overallRatio);

  const pickedUE = pickedSubject ? ues.find((u) => u.id === pickedSubject.ueId) : null;
  const pickedStarter = pickedSubject ? progress.starterScores[pickedSubject.code] : undefined;
  const lastSubject = ALL_SUBJECTS.find((s) => s.code === progress.lastSubjectCode) ?? ALL_SUBJECTS[0];

  return (
    <div className="space-y-9 animate-enter">
      {/* Crisp Light Studio Hero with Live Mastery Ring */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            {/* Circular Progress Gauge */}
            <div className="hidden sm:flex relative h-16 w-16 shrink-0 items-center justify-center">
              <svg viewBox="0 0 68 68" className="h-16 w-16 -rotate-90" aria-hidden="true">
                <circle
                  cx="34"
                  cy="34"
                  r="28"
                  fill="none"
                  strokeWidth="6"
                  className="stroke-slate-100"
                />
                <circle
                  cx="34"
                  cy="34"
                  r="28"
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="stroke-blue-600 transition-all duration-500"
                />
              </svg>
              <span className="absolute text-xs font-bold tabular-nums text-slate-900">
                {overallPct}%
              </span>
            </div>

            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-600">
                <span>IUT de Douala</span>
                <span aria-hidden="true">·</span>
                <span>Génie Informatique Semestre 3</span>
                <span aria-hidden="true">·</span>
                <span>SN & Rattrapage</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
                {getTimeGreeting()}, que voulez&#8209;vous réviser&nbsp;?
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {hasAnyProgress
                  ? `Progression globale : ${completedStarters}/${ALL_SUBJECTS.length} démarrages, ${completedSections}/${totalSections} fiches étudiées et ${quizCorrect} QCM réussis.`
                  : 'Choisissez une matière ci-dessous pour démarrer par un exercice interactif sur le site, puis ouvrez le cours ou le labo.'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onStartStarter(lastSubject.code)}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
              >
                <Play className="h-4 w-4" />
                {hasAnyProgress ? 'Reprendre' : 'Commencer'} {lastSubject.code}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-blue-600" />
                Quiz rapide
              </button>
            </div>
            <div className="flex items-center justify-between sm:justify-start lg:justify-end gap-3 text-xs text-slate-500">
              <span className="truncate max-w-[230px]">{lastSubject.title}</span>
              <PWAInstallButton variant="subtle" />
            </div>
          </div>
        </div>
      </section>

      {/* UE Shelves & Official 11 Lessons */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="grid grid-cols-4 sm:flex sm:items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl w-full sm:w-fit">
            {[
              { id: 'all', label: 'Toutes (11)', shortLabel: 'Toutes' },
              { id: 'ue31', label: 'UE GI 31 · SI & Logiciel', shortLabel: 'UE 31' },
              { id: 'ue32', label: 'UE GI 32 · Maths', shortLabel: 'UE 32' },
              { id: 'ue33', label: 'UE GI 33 · Droit & Gestion', shortLabel: 'UE 33' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedUE(tab.id as 'all' | UEId)}
                className={`px-2 sm:px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center ${
                  selectedUE === tab.id
                    ? 'bg-white text-blue-600 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-500 tabular-nums">
            {completedStarters} / {ALL_SUBJECTS.length} exercices de démarrage effectués
          </span>
        </div>

        <div className="space-y-7">
          {visibleGroups.map(({ ue, subjects }) => (
            <div
              key={ue.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
            >
              {/* Illustrated UE Header */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr_200px] items-center gap-4 bg-slate-50 border-b border-slate-200 px-6 py-5">
                <div className="space-y-1">
                  <div className="font-mono text-xs font-semibold text-blue-600">
                    {ue.code}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    {ue.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                    {ue.description}
                  </p>
                </div>
                <div className="hidden md:block h-28 w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <img
                    src={ue.imagePath}
                    alt={ue.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Subject Grid inside UE */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200">
                {subjects.map((subject) => {
                  const doneSections = subject.sections.filter((sec) => progress.completedSections[sec.id]).length;
                  const totalSubSections = subject.sections.length;
                  const pct = totalSubSections > 0 ? Math.round((doneSections / totalSubSections) * 100) : 0;
                  const starter = progress.starterScores[subject.code];

                  return (
                    <button
                      key={subject.code}
                      type="button"
                      onClick={() => setPickedSubject(subject)}
                      className="group bg-white p-5 sm:p-6 text-left hover:bg-blue-50/40 transition-colors cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-semibold text-blue-600">
                            {subject.code}
                          </span>
                          <span className="text-slate-500">
                            {subject.sections.length} fiche{subject.sections.length > 1 ? 's' : ''} · ~{subject.estimatedMinutes} min
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                          {subject.title}
                        </h3>

                        <p className="text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-2">
                          {subject.description}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-2 border-t border-slate-100">
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              starter || pct > 0 ? 'bg-blue-600' : 'bg-slate-200'
                            }`}
                            style={{ width: `${Math.max(pct, starter ? 25 : 0)}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          {starter ? (
                            <span className="inline-flex items-center gap-1 font-medium text-emerald-700 tabular-nums">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Démarrage : {starter.score}/{starter.total}
                            </span>
                          ) : (
                            <span className="text-slate-500">
                              {subject.hasLab ? 'Labo interactif inclus' : 'Exercice & cours'}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                            Ouvrir
                            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clean Progress Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="p-5 border-b lg:border-b-0 border-r border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Play className="h-3.5 w-3.5 text-blue-600" />
            Démarrages faits
          </div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
            {completedStarters} / {ALL_SUBJECTS.length}
          </div>
        </div>
        <div className="p-5 border-b lg:border-b-0 lg:border-r border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <BookOpen className="h-3.5 w-3.5 text-blue-600" />
            Fiches étudiées
          </div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
            {completedSections} / {totalSections}
          </div>
        </div>
        <div className="p-5 border-r border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            QCM réussis
          </div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
            {quizCorrect} / {quizEntries.length > 0 ? quizEntries.length : QUIZ_QUESTIONS.length}
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Layers className="h-3.5 w-3.5 text-blue-600" />
            Cartes maîtrisées
          </div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900">
            {masteredCards} / {allCards.length}
          </div>
        </div>
      </section>

      {/* Focused Subject Action Sheet */}
      {pickedSubject && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/25 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="picked-subject-title"
          onClick={() => setPickedSubject(null)}
        >
          <div
            className="animate-pop w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono font-semibold text-blue-600">
                  {pickedSubject.code} · {pickedUE?.title}
                </div>
                <h2 id="picked-subject-title" className="text-xl sm:text-2xl font-bold text-slate-900">
                  {pickedSubject.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pickedSubject.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPickedSubject(null)}
                aria-label="Fermer"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  const code = pickedSubject.code;
                  setPickedSubject(null);
                  onStartStarter(code);
                }}
                className="w-full min-h-[54px] rounded-xl bg-blue-600 px-5 py-3.5 text-left text-white hover:bg-blue-700 transition-colors flex items-center justify-between gap-3 cursor-pointer shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <Play className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold">
                      {pickedStarter
                        ? `Refaire l’exercice de démarrage (${pickedStarter.score}/${pickedStarter.total})`
                        : 'Commencer par l’exercice de démarrage'}
                    </div>
                    <div className="text-xs text-blue-100">
                      3 questions interactives avec indices et correction immédiate
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const code = pickedSubject.code;
                    setPickedSubject(null);
                    onOpenSubject(code);
                  }}
                  className="min-h-[50px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left hover:border-blue-300 hover:bg-blue-50/40 transition-colors flex items-center gap-2.5 cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 text-blue-600 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Cours & corrigés</div>
                    <div className="text-xs text-slate-500">
                      {pickedSubject.sections.length} fiche{pickedSubject.sections.length > 1 ? 's' : ''}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const code = pickedSubject.code;
                    setPickedSubject(null);
                    onStartSubjectQuiz(code);
                  }}
                  className="min-h-[50px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left hover:border-blue-300 hover:bg-blue-50/40 transition-colors flex items-center gap-2.5 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">QCM d’examen</div>
                    <div className="text-xs text-slate-500">SN & Rattrapage</div>
                  </div>
                </button>
              </div>

              {pickedSubject.hasLab && (
                <button
                  type="button"
                  onClick={() => {
                    const code = pickedSubject.code;
                    setPickedSubject(null);
                    onOpenSubject(code);
                  }}
                  className="w-full min-h-[44px] rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100/70 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  Un laboratoire de calcul interactif est inclus dans cette matière
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
