import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, FlaskConical, Search } from 'lucide-react';
import { UE, UEId } from '../types/revision';
import { ALL_SUBJECTS } from '../data/quizzesAndCards';

interface WelcomeViewProps {
  ues: UE[];
  onSelectSubject: (subjectCode: string) => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({ ues, onSelectSubject }) => {
  const [step, setStep] = useState<'prompt' | 'list'>('prompt');
  const [selectedUE, setSelectedUE] = useState<'all' | UEId>('all');
  const [query, setQuery] = useState('');

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filteredUes = selectedUE === 'all' ? ues : ues.filter((u) => u.id === selectedUE);
    return filteredUes
      .map((ue) => ({
        ue,
        subjects: ALL_SUBJECTS.filter((s) => {
          if (s.ueId !== ue.id) return false;
          if (!q) return true;
          return (
            s.code.toLowerCase().includes(q) ||
            s.title.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((group) => group.subjects.length > 0);
  }, [ues, selectedUE, query]);

  return (
    <div className="min-h-screen study-grid text-slate-900 flex flex-col">
      {/* Minimal clean light header */}
      <header className="w-full max-w-4xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight text-slate-900 select-none">
          revision
        </span>
        {step === 'list' ? (
          <button
            type="button"
            onClick={() => setStep('prompt')}
            className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </button>
        ) : (
          <span className="text-xs font-medium text-slate-500">
            IUT de Douala · GI Semestre 3
          </span>
        )}
      </header>

      {step === 'prompt' ? (
        <main className="flex-1 flex flex-col items-center justify-center px-5 pb-20">
          <div className="animate-enter max-w-xl w-full rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-sm px-7 py-11 sm:px-12 sm:py-14 text-center shadow-[0_20px_50px_-28px_rgba(37,99,235,0.18)] space-y-7">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-blue-600">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Génie Informatique</span>
                <span aria-hidden="true">·</span>
                <span>11 matières</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] text-balance">
                Que voulez&#8209;vous réviser&nbsp;?
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-md mx-auto">
                Choisissez une matière pour lancer immédiatement un exercice interactif sur le site, puis explorez les cours et corrigés.
              </p>
            </div>

            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() => setStep('list')}
                className="min-h-[54px] inline-flex items-center justify-center gap-2.5 rounded-2xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white hover:bg-blue-700 active:scale-[0.98] transition-all shadow-sm hover:shadow-md cursor-pointer"
              >
                Choisir la matière
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </main>
      ) : (
        <main className="animate-enter flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 pt-2 pb-16 space-y-6">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Choisissez votre matière
              </h1>
              <p className="text-sm text-slate-600">
                Cliquez sur une leçon ci-dessous pour démarrer votre séance. Vous pourrez changer de matière à tout moment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="grid grid-cols-4 sm:flex sm:items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl w-full sm:w-fit">
                {[
                  { id: 'all', label: 'Toutes (11)', shortLabel: 'Toutes' },
                  { id: 'ue31', label: 'UE 31', shortLabel: 'UE 31' },
                  { id: 'ue32', label: 'UE 32', shortLabel: 'UE 32' },
                  { id: 'ue33', label: 'UE 33', shortLabel: 'UE 33' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedUE(tab.id as 'all' | UEId)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center ${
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

              <label className="relative block w-full sm:w-64">
                <span className="sr-only">Filtrer les matières</span>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher une matière..."
                  className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
              </label>
            </div>
          </div>

          {visibleGroups.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
              Aucune matière ne correspond à « {query} ».
            </div>
          ) : (
            <div className="space-y-6">
              {visibleGroups.map(({ ue, subjects }) => (
                <section
                  key={ue.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
                >
                  <div className="px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <div className="font-mono text-xs font-semibold text-blue-600">
                        {ue.code}
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                        {ue.title}
                      </h2>
                    </div>
                    <img
                      src={ue.imagePath}
                      alt={ue.imageAlt}
                      className="hidden sm:block h-14 w-20 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                  </div>

                  <div className="divide-y divide-slate-100">
                    {subjects.map((subject) => (
                      <button
                        key={subject.code}
                        type="button"
                        onClick={() => onSelectSubject(subject.code)}
                        className="group w-full min-h-[68px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-blue-50/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start sm:items-center gap-4 min-w-0">
                          <span className="font-mono text-xs font-semibold text-blue-600 shrink-0 w-14 mt-0.5 sm:mt-0">
                            {subject.code}
                          </span>
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                              {subject.title}
                            </div>
                            <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                              <span>
                                {subject.sections.length} fiche{subject.sections.length > 1 ? 's' : ''} · ~{subject.estimatedMinutes} min
                              </span>
                              {subject.hasLab && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                    <FlaskConical className="h-3 w-3" />
                                    Labo interactif
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </main>
      )}
    </div>
  );
};
