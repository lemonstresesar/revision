import React, { useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Upload,
} from 'lucide-react';
import { RevisionProgress } from '../types/revision';
import {
  ARCHIVE_DOCUMENTS,
  DRIVE_FOLDER_URL,
} from '../data/quizzesAndCards';
import { PWAInstallButton } from './PWAControls';

interface ArchivesViewProps {
  progress: RevisionProgress;
  onReplaceProgress: (next: RevisionProgress) => void;
  onResetProgress: () => void;
  onOpenSubject?: (code: string) => void;
}

export const ArchivesView: React.FC<ArchivesViewProps> = ({
  progress,
  onReplaceProgress,
  onResetProgress,
}) => {
  const [backupFeedback, setBackupFeedback] = useState<string | null>(null);

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revision-progression-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setBackupFeedback('Sauvegarde JSON téléchargée.');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? '')) as RevisionProgress;
        if (parsed && typeof parsed === 'object' && parsed.completedSections && parsed.quizAnswers) {
          onReplaceProgress({
            ...parsed,
            starterScores: parsed.starterScores ?? {},
          });
          setBackupFeedback('Progression restaurée depuis votre sauvegarde JSON.');
        } else {
          setBackupFeedback('Format JSON non reconnu.');
        }
      } catch {
        setBackupFeedback('Impossible de lire ce fichier JSON.');
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  return (
    <div className="space-y-10 animate-enter">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Archives & Sujets
          </h1>
          <p className="text-sm text-slate-600">
            Les 6 sujets PDF officiels de l’IUT de Douala et la sauvegarde locale de votre progression.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <PWAInstallButton variant="subtle" showFallbackInfo />
          <a
            href={DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 whitespace-nowrap"
          >
            Ouvrir le dossier Drive
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* The 6 Drive PDFs */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Les 6 sujets PDF d’origine
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARCHIVE_DOCUMENTS.map((doc) => (
            <a
              key={doc.id}
              href={doc.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:bg-blue-50/30 transition-all flex flex-col justify-between gap-3 shadow-xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                  <FileText className="h-3.5 w-3.5 text-blue-600" />
                  <span>{doc.ueCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{doc.session}</span>
                  <span aria-hidden="true">·</span>
                  <span>{doc.pages} p.</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-900 break-words group-hover:text-blue-600">
                  {doc.title}
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  {doc.contents.map((c) => (
                    <li key={c}>· {c}</li>
                  ))}
                </ul>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 pt-2.5 border-t border-slate-100">
                Ouvrir le PDF sur Drive
                <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Local Backup & Reset */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-slate-900">
            Sauvegarde de votre progression
          </h2>
          <p className="text-xs text-slate-500">
            {backupFeedback ?? 'Exportez ou restaurez vos exercices de démarrage, scores QCM et cartes personnelles en JSON.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportJSON}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Exporter JSON
          </button>
          <label className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 cursor-pointer">
            <Upload className="h-3.5 w-3.5" />
            Importer JSON
            <input type="file" accept=".json,application/json" onChange={handleImportJSON} className="hidden" />
          </label>
          <button
            type="button"
            onClick={onResetProgress}
            className="min-h-[40px] rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
          >
            Réinitialiser
          </button>
        </div>
      </section>
    </div>
  );
};
