import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Layers,
  Play,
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
  VERIFIED_CORRECTIONS,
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

  const visibleSubjects = useMemo(() => {
    if (selectedUE === 'all') return ALL_SUBJECTS;
    return ALL_SUBJECTS.filter((s) => s.ueId === selectedUE);
  }, [selectedUE]);

  const totalSections = ALL_SUBJECTS.reduce((sum, s) => sum + s.sections.length, 0);
  const completedSections = Object.values(progress.completedSections).filter(Boolean).length;
  const completedStarters = Object.keys(progress.starterScores).length;
  const quizEntries = Object.values(progress.quizAnswers);
  const quizCorrect = quizEntries.filter((q) => q.isCorrect).length;
  const allCards = [...INITIAL_FLASHCARDS, ...progress.customCards];
  const masteredCards = allCards.filter((c) => progress.cardStatuses[c.id] === 'mastered').length;

  const pickedUE = pickedSubject ? ues.find((u) => u.id === pickedSubject.ueId) : null;
  const pickedStarter = pickedSubject ? progress.starterScores[pickedSubject.code] : undefined;

  return (
    <div className="space-y-10">
      {/* Bright, Friendly Guided Welcome */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-700">
              <span>IUT de Douala</span>
              <span aria-hidden="true">·</span>
              <span>Génie Informatique Semestre 3</span>
              <span aria-hidden="true">·</span>
              <span>SN & Rattrapage</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Que voulez-vous réviser aujourd’hui ?
            </h1>

            <p className="text-base leading-relaxed text-slate-600">
              Choisissez une matière ci-dessous pour commencer par un court exercice interactif directement sur le site, puis approfondissez avec le cours et les corrigés vérifiés.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onStartStarter(progress.lastSubjectCode || 'GI 311')}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            >
              <Play className="h-4 w-4" />
              Reprendre {progress.lastSubjectCode || 'GI 311'}
            </button>
            <PWAInstallButton variant="subtle" />
          </div>
        </div>

        {/* Clean 3-step guide (Jakob's Law / progressive disclosure) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {[
            { num: '1', label: 'Choisir une matière', detail: '11 cours répartis sur 3 UE' },
            { num: '2', label: 'Exercice de démarrage', detail: '3 questions rapides avec indices' },
            { num: '3', label: 'Cours, QCM & labos', detail: 'Corrigés vérifiés hors ligne' },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center gap-3"
            >
              <span className="h-7 w-7 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0">
                {step.num}
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 truncate">{step.label}</div>
                <div className="text-xs text-slate-500 truncate">{step.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Primary Interactive Chooser (Hick's Law: clear UE tabs + scannable subject cards) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="grid grid-cols-4 sm:flex sm:items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl w-full sm:w-fit">
            {[
              { id: 'all', label: 'Toutes (11)', shortLabel: 'Toutes' },
              { id: 'ue31', label: 'UE 31 · SI & Logiciel', shortLabel: 'UE 31' },
              { id: 'ue32', label: 'UE 32 · Maths', shortLabel: 'UE 32' },
              { id: 'ue33', label: 'UE 33 · Droit & Gestion', shortLabel: 'UE 33' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedUE(tab.id as 'all' | UEId)}
                className={`px-2 sm:px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center ${
                  selectedUE === tab.id
                    ? 'bg-white text-blue-700 shadow-xs font-semibold'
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleSubjects.map((subject) => {
            const doneSections = subject.sections.filter((sec) => progress.completedSections[sec.id]).length;
            const totalSubSections = subject.sections.length;
            const pct = totalSubSections > 0 ? Math.round((doneSections / totalSubSections) * 100) : 0;
            const starter = progress.starterScores[subject.code];
            const ue = ues.find((u) => u.id === subject.ueId);

            return (
              <button
                key={subject.code}
                type="button"
                onClick={() => setPickedSubject(subject)}
                className="group text-left rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-blue-700">{subject.code}</span>
                    <span className="text-slate-500 truncate">{ue?.shortTitle}</span>
                  </div>

                  <h2 className="text-base font-semibold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                    {subject.shortTitle}
                  </h2>

                  <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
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
                        ~{subject.estimatedMinutes} min{subject.hasLab ? ' · Labo inclus' : ''}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-semibold text-blue-700">
                      Choisir
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact Light Progress Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-slate-200 bg-white overflow-hidden">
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

      {/* Trust Callout: Verified PDF Corrections */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              {VERIFIED_CORRECTIONS.length} erreurs des corrigés PDF officiels ont été rectifiées
            </h2>
            <p className="text-sm text-slate-600">
              Dichotomie, inclusion-exclusion, variance statistique, Simplexe et SQL ont tous été recalculés pour éviter les pièges le jour de l’examen.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('archives')}
          className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Voir les 8 corrections
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>

      {/* Focused Subject Action Modal (Hick's Law + Von Restorff CTA) */}
      {pickedSubject && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/25 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="picked-subject-title"
          onClick={() => setPickedSubject(null)}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white p-6 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono font-semibold text-blue-700">
                  {pickedSubject.code} · {pickedUE?.shortTitle}
                </div>
                <h2 id="picked-subject-title" className="text-xl font-bold text-slate-900">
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
              {/* Primary CTA: Starter Exercise right on the site */}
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
                  className="min-h-[50px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:border-blue-300 hover:bg-blue-50/40 transition-colors flex items-center gap-2.5 cursor-pointer"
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
                  className="min-h-[50px] rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:border-blue-300 hover:bg-blue-50/40 transition-colors flex items-center gap-2.5 cursor-pointer"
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
                  className="w-full min-h-[44px] rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs font-medium text-emerald-800 hover:bg-emerald-50 flex items-center justify-center gap-2 cursor-pointer"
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
