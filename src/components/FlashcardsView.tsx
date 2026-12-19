import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { CardStatus, Flashcard, RevisionProgress, UEId } from '../types/revision';
import { ALL_SUBJECTS, INITIAL_FLASHCARDS } from '../data/quizzesAndCards';

interface FlashcardsViewProps {
  progress: RevisionProgress;
  onRateCard: (cardId: string, status: CardStatus) => void;
  onAddCard: (card: Flashcard) => void;
  onDeleteCustomCard: (cardId: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  progress,
  onRateCard,
  onAddCard,
  onDeleteCustomCard,
}) => {
  const [ueFilter, setUeFilter] = useState<'all' | UEId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | CardStatus>('all');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newSubject, setNewSubject] = useState('GI 311');
  const [formError, setFormError] = useState('');

  const allCards = useMemo(
    () => [...INITIAL_FLASHCARDS, ...progress.customCards],
    [progress.customCards]
  );

  const deck = useMemo(() => {
    return allCards.filter((c) => {
      if (ueFilter !== 'all' && c.ueId !== ueFilter) return false;
      const status: CardStatus = progress.cardStatuses[c.id] ?? 'new';
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      return true;
    });
  }, [allCards, ueFilter, statusFilter, progress.cardStatuses]);

  const safeIdx = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const current = deck[safeIdx];

  const handleRate = (status: CardStatus) => {
    if (!current) return;
    onRateCard(current.id, status);
    setFlipped(false);
    if (deck.length > 1) {
      setIndex((i) => (i + 1) % deck.length);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Space' && current) {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight' && deck.length > 0) {
        setFlipped(false);
        setIndex((i) => (i + 1) % deck.length);
      } else if (e.key === 'ArrowLeft' && deck.length > 0) {
        setFlipped(false);
        setIndex((i) => (i - 1 + deck.length) % deck.length);
      } else if (e.key === '1' && current) {
        handleRate('review');
      } else if (e.key === '2' && current) {
        handleRate('mastered');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) {
      setFormError('Remplissez la question et la réponse.');
      return;
    }
    const subj = ALL_SUBJECTS.find((s) => s.code === newSubject) ?? ALL_SUBJECTS[0];
    onAddCard({
      id: `custom-${Date.now()}`,
      subjectCode: subj.code,
      ueId: subj.ueId,
      session: 'LES DEUX',
      front: newFront.trim(),
      back: newBack.trim(),
      tag: 'Carte perso',
      isCustom: true,
    });
    setNewFront('');
    setNewBack('');
    setFormError('');
    setShowCreate(false);
  };

  const masteredCount = allCards.filter((c) => progress.cardStatuses[c.id] === 'mastered').length;
  const reviewCount = allCards.filter((c) => progress.cardStatuses[c.id] === 'review').length;
  const masteryPct = Math.round((masteredCount / Math.max(1, allCards.length)) * 100);

  return (
    <div className="space-y-7 max-w-3xl mx-auto animate-enter">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Flashcards
          </h1>
          <p className="text-sm text-slate-600 tabular-nums">
            {masteredCount} maîtrisée{masteredCount > 1 ? 's' : ''} · {reviewCount} à revoir · {allCards.length} carte{allCards.length > 1 ? 's' : ''} au total
          </p>
          <div className="flex items-center gap-3 max-w-xs">
            <div className="h-1.5 flex-1 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500">{masteryPct}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((s) => !s)}
          className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Nouvelle carte
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreateSubmit}
          className="animate-pop rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-xs"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Ajouter une fiche personnelle
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="text-xs font-medium text-slate-600">
              Matière
              <select
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800"
              >
                {ALL_SUBJECTS.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.code} — {s.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block text-xs font-medium text-slate-600">
            Recto (question / concept)
            <input
              type="text"
              value={newFront}
              onChange={(e) => setNewFront(e.target.value)}
              placeholder="Ex : Quelle est la complexité de la dichotomie ?"
              className="mt-1 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            Verso (réponse concise)
            <textarea
              rows={3}
              value={newBack}
              onChange={(e) => setNewBack(e.target.value)}
              placeholder="Ex : O(log n) car l’intervalle est divisé par 2 à chaque itération."
              className="mt-1 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </label>
          {formError && <p className="text-xs text-rose-600">{formError}</p>}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Enregistrer la carte
            </button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl">
          {([['all', 'Toutes'], ['ue31', 'UE 31'], ['ue32', 'UE 32'], ['ue33', 'UE 33']] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => { setUeFilter(id); setIndex(0); setFlipped(false); }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${
                ueFilter === id ? 'bg-white text-blue-600 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl">
          {([['all', 'Tous statuts'], ['review', 'À revoir'], ['mastered', 'Maîtrisées']] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => { setStatusFilter(id); setIndex(0); setFlipped(false); }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap cursor-pointer ${
                statusFilter === id ? 'bg-white text-blue-600 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {!current ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
          <p className="text-sm text-slate-600">Aucune carte dans cette sélection.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Tactile 3D Flashcard */}
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label={flipped ? 'Afficher la question' : 'Afficher la réponse'}
            className="w-full h-72 sm:h-80 perspective-1200 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 rounded-2xl"
          >
            <div
              className={`relative w-full h-full preserve-3d transition-transform duration-300 ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-sm">
                <div className="px-7 py-3.5 border-b border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-medium text-blue-600">
                    {current.subjectCode} · {current.tag}
                  </span>
                  <span className="font-mono tabular-nums">{safeIdx + 1} / {deck.length}</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold leading-snug text-slate-900 text-center px-7">
                  {current.front}
                </p>
                <div className="pb-5 text-center text-xs text-blue-600 font-medium">
                  Touchez la carte ou appuyez sur Espace pour la retourner
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-blue-200 bg-blue-50/90 overflow-hidden flex flex-col justify-between shadow-sm">
                <div className="px-7 py-3.5 border-b border-blue-200/70 bg-blue-100/60 flex items-center justify-between text-xs text-blue-700 font-semibold">
                  <span>Réponse</span>
                  <span className="font-mono">{current.subjectCode}</span>
                </div>
                <p className="text-base sm:text-lg leading-relaxed whitespace-pre-line text-slate-900 text-center px-7 font-medium">
                  {current.back}
                </p>
                <div className="pb-5 text-center text-xs text-slate-600">
                  Évaluez votre maîtrise ci-dessous
                </div>
              </div>
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Carte précédente"
                onClick={() => { setFlipped(false); setIndex((i) => (i - 1 + deck.length) % deck.length); }}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-blue-300 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Carte suivante"
                onClick={() => { setFlipped(false); setIndex((i) => (i + 1) % deck.length); }}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-blue-300 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              {current.isCustom && (
                <button
                  type="button"
                  aria-label="Supprimer cette carte personnelle"
                  onClick={() => {
                    onDeleteCustomCard(current.id);
                    setFlipped(false);
                  }}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleRate('review')}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                À revoir
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Maîtrisée
              </button>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 hidden sm:block text-center">
            Raccourcis clavier : Espace retourner · ←/→ naviguer · 1 À revoir · 2 Maîtrisée
          </p>
        </div>
      )}
    </div>
  );
};
