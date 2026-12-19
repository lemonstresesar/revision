import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  FlaskConical,
  Play,
  Search,
} from 'lucide-react';
import { RevisionProgress, StudyBlock, Subject, UE, UEId } from '../types/revision';
import { ALL_SUBJECTS } from '../data/quizzesAndCards';
import { ExamDiagram } from './ExamDiagrams';
import { InteractiveLab } from './InteractiveLabs';

interface CoursesViewProps {
  ues: UE[];
  selectedUE: UEId | 'all';
  activeSubjectCode: string | null;
  progress: RevisionProgress;
  onSelectUE: (ue: UEId | 'all') => void;
  onOpenSubject: (code: string | null) => void;
  onToggleSectionDone: (sectionId: string) => void;
  onStartStarter: (subjectCode: string) => void;
  onStartSubjectQuiz: (subjectCode: string) => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({
  ues,
  selectedUE,
  activeSubjectCode,
  progress,
  onSelectUE,
  onOpenSubject,
  onToggleSectionDone,
  onStartStarter,
  onStartSubjectQuiz,
}) => {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'cours' | 'resume' | 'labo'>('cours');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [revealedCorrections, setRevealedCorrections] = useState<Record<string, boolean>>({});

  const activeSubject = activeSubjectCode
    ? ALL_SUBJECTS.find((s) => s.code === activeSubjectCode) ?? null
    : null;

  const filteredSubjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_SUBJECTS.filter((s) => {
      if (selectedUE !== 'all' && s.ueId !== selectedUE) return false;
      if (!q) return true;
      return (
        s.code.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.keyPoints.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [selectedUE, search]);

  const handleCopyCode = (key: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const toggleReveal = (key: string) => {
    setRevealedCorrections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (activeSubject) {
    const ue = ues.find((u) => u.id === activeSubject.ueId);
    const completedCount = activeSubject.sections.filter((sec) => progress.completedSections[sec.id]).length;
    const starter = progress.starterScores[activeSubject.code];

    return (
      <div className="space-y-8">
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => {
              onOpenSubject(null);
              setActiveTab('cours');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-700 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux matières
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
                <span className="font-semibold text-blue-700">{activeSubject.code}</span>
                <span aria-hidden="true">·</span>
                <span>{ue?.code}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans">~{activeSubject.estimatedMinutes} min</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans tabular-nums">
                  {completedCount}/{activeSubject.sections.length} fiche{activeSubject.sections.length > 1 ? 's' : ''} vue{activeSubject.sections.length > 1 ? 's' : ''}
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {activeSubject.title}
              </h1>
              <p className="text-sm leading-relaxed text-slate-600">
                {activeSubject.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onStartStarter(activeSubject.code)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Play className="h-4 w-4" />
                {starter ? `Démarrage (${starter.score}/${starter.total})` : 'Exercice de démarrage'}
              </button>
              <button
                type="button"
                onClick={() => onStartSubjectQuiz(activeSubject.code)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                QCM {activeSubject.code}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl w-fit max-w-full overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab('cours')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'cours'
                  ? 'bg-white text-blue-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Cours & Corrigés ({activeSubject.sections.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('resume')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'resume'
                  ? 'bg-white text-blue-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Points clés ({activeSubject.keyPoints.length})
            </button>
            {activeSubject.hasLab && (
              <button
                type="button"
                onClick={() => setActiveTab('labo')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'labo'
                    ? 'bg-white text-blue-700 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5" />
                Labo interactif
              </button>
            )}
          </div>
        </div>

        {activeTab === 'resume' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">
              L’essentiel à maîtriser pour l’examen
            </h2>
            <ul className="space-y-3">
              {activeSubject.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="font-mono text-xs text-blue-700 font-semibold mt-0.5 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'labo' && activeSubject.hasLab && (
          <InteractiveLab labType={activeSubject.hasLab} />
        )}

        {activeTab === 'cours' && (
          <div className="space-y-8">
            {activeSubject.sections.map((section) => {
              const isDone = Boolean(progress.completedSections[section.id]);
              return (
                <article
                  key={section.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono">{section.session}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {section.kind === 'cours'
                            ? 'Synthèse de cours'
                            : section.kind === 'exercice'
                            ? 'Exercice corrigé'
                            : section.kind === 'cas-pratique'
                            ? 'Cas pratique'
                            : 'QCM corrigé'}
                        </span>
                      </div>
                      <h2 className="text-xl font-semibold text-slate-900">
                        {section.title}
                      </h2>
                      <p className="text-sm text-slate-600">{section.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSectionDone(section.id)}
                      className={`min-h-[40px] inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDone
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      {isDone ? 'Maîtrisée' : 'Marquer vue'}
                    </button>
                  </div>

                  <div className="space-y-5">
                    {section.blocks.map((block, bIdx) => (
                      <BlockRenderer
                        key={bIdx}
                        block={block}
                        blockKey={`${section.id}-${bIdx}`}
                        copiedKey={copiedKey}
                        revealed={Boolean(revealedCorrections[`${section.id}-${bIdx}`])}
                        onToggleReveal={() => toggleReveal(`${section.id}-${bIdx}`)}
                        onCopy={handleCopyCode}
                      />
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Cours & Corrigés vérifiés
        </h1>
        <p className="text-sm text-slate-600">
          Les 11 matières de l’année 2023-2024 (IUT de Douala), filtrables par UE ou par mot-clé.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl overflow-x-auto no-scrollbar w-fit max-w-full">
          {[
            { id: 'all', label: 'Toutes (11)' },
            { id: 'ue31', label: 'UE GI 31' },
            { id: 'ue32', label: 'UE GI 32' },
            { id: 'ue33', label: 'UE GI 33' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectUE(tab.id as UEId | 'all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedUE === tab.id
                  ? 'bg-white text-blue-700 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <label className="relative block w-full md:w-72">
          <span className="sr-only">Rechercher une matière ou un concept</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher (SQL, Simplexe, IEEE...)"
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
          />
        </label>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            Aucune matière ne correspond à « {search} ».
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSubjects.map((subject: Subject) => {
            const done = subject.sections.filter((sec) => progress.completedSections[sec.id]).length;
            const ue = ues.find((u) => u.id === subject.ueId);
            const starter = progress.starterScores[subject.code];
            return (
              <div
                key={subject.code}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 hover:border-blue-300 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
                    <span className="font-semibold text-blue-700">{subject.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ue?.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-sans">~{subject.estimatedMinutes} min</span>
                    {subject.hasLab && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-sans text-emerald-700 font-medium">Labo inclus</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900 leading-snug">
                    {subject.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {subject.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                  <span className="text-slate-500 tabular-nums">
                    {done} / {subject.sections.length} fiche{subject.sections.length > 1 ? 's' : ''} vue{subject.sections.length > 1 ? 's' : ''}
                    {starter ? ` · Démarrage ${starter.score}/${starter.total}` : ''}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onStartStarter(subject.code)}
                      className="font-medium text-slate-600 hover:text-blue-700 cursor-pointer"
                    >
                      S’exercer
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenSubject(subject.code);
                        setActiveTab('cours');
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline cursor-pointer"
                    >
                      Lire le cours
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface BlockRendererProps {
  block: StudyBlock;
  blockKey: string;
  copiedKey: string | null;
  revealed: boolean;
  onToggleReveal: () => void;
  onCopy: (key: string, text: string) => void;
}

const BlockRenderer: React.FC<BlockRendererProps> = ({
  block,
  blockKey,
  copiedKey,
  revealed,
  onToggleReveal,
  onCopy,
}) => {
  if (block.type === 'text') {
    return <p className="text-sm leading-relaxed text-slate-700">{block.content}</p>;
  }

  if (block.type === 'bullets' && block.items) {
    return (
      <div className="space-y-2.5">
        {block.title && (
          <h3 className="text-sm font-semibold text-slate-900">{block.title}</h3>
        )}
        <ul className="space-y-2 list-disc pl-5 text-sm leading-relaxed text-slate-700">
          {block.items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (block.type === 'formula') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
        {block.title && (
          <div className="text-xs font-semibold text-slate-600">{block.title}</div>
        )}
        <pre className="font-mono text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap text-slate-900 overflow-x-auto">
          {block.content}
        </pre>
      </div>
    );
  }

  // Light-only code block (no dark box!)
  if (block.type === 'code' && block.content) {
    return (
      <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 text-slate-800">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-100 border-b border-slate-200 text-xs">
          <span className="text-slate-700 font-semibold">{block.title ?? block.language ?? 'Code'}</span>
          <button
            type="button"
            onClick={() => onCopy(blockKey, block.content ?? '')}
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-700 font-medium cursor-pointer"
          >
            {copiedKey === blockKey ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedKey === blockKey ? 'Copié' : 'Copier'}
          </button>
        </div>
        <pre className="p-4 text-xs leading-relaxed font-mono overflow-x-auto text-slate-800">
          <code>{block.content}</code>
        </pre>
      </div>
    );
  }

  if (block.type === 'table' && block.headers && block.rows) {
    return (
      <div className="space-y-2.5">
        {block.title && (
          <h3 className="text-sm font-semibold text-slate-900">{block.title}</h3>
        )}
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                {block.headers.map((h) => (
                  <th key={h} className="px-4 py-2.5 font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="align-top">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className={`px-4 py-2.5 text-slate-700 ${cIdx === 0 ? 'font-medium text-slate-900' : ''}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Interactive active-recall toggle on verified corrections
  if (block.type === 'correction') {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
            {block.title ?? 'Correction vérifiée'}
          </div>
          <button
            type="button"
            onClick={onToggleReveal}
            className="inline-flex items-center gap-1 text-xs font-medium text-amber-900 hover:underline cursor-pointer"
          >
            {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {revealed ? 'Masquer le détail' : 'Afficher le détail'}
          </button>
        </div>
        {revealed ? (
          <p className="text-sm leading-relaxed whitespace-pre-line text-amber-950">
            {block.content}
          </p>
        ) : (
          <p className="text-xs text-amber-800">
            Cliquez sur « Afficher le détail » après avoir essayé de repérer l’erreur vous-même.
          </p>
        )}
      </div>
    );
  }

  if (block.type === 'callout') {
    return (
      <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 space-y-1.5">
        {block.title && (
          <h3 className="text-sm font-semibold text-blue-950">{block.title}</h3>
        )}
        <p className="text-sm leading-relaxed text-blue-900">{block.content}</p>
      </div>
    );
  }

  if (block.type === 'diagram' && block.diagramId) {
    return (
      <div className="space-y-2.5">
        {block.title && (
          <h3 className="text-sm font-semibold text-slate-900">{block.title}</h3>
        )}
        <ExamDiagram diagramId={block.diagramId} />
      </div>
    );
  }

  return null;
};
