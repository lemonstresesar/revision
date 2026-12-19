import { useCallback, useEffect, useState } from 'react';
import {
  Archive,
  BookOpen,
  Check,
  CheckSquare,
  Home,
  Layers,
  Share2,
} from 'lucide-react';
import {
  CardStatus,
  Flashcard,
  NavView,
  RevisionProgress,
  UEId,
} from './types/revision';
import { DRIVE_FOLDER_URL, UES } from './data/quizzesAndCards';
import {
  getDefaultProgress,
  loadProgress,
  saveProgress,
  shouldShowWelcome,
  updateStudyStreak,
} from './utils/storage';
import { WelcomeView } from './components/WelcomeView';
import { HomeView } from './components/HomeView';
import { StarterExerciseView } from './components/StarterExerciseView';
import { CoursesView } from './components/CoursesView';
import { QuizView } from './components/QuizView';
import { FlashcardsView } from './components/FlashcardsView';
import { ArchivesView } from './components/ArchivesView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';

const NAV_ITEMS: Array<{ id: NavView; label: string; icon: typeof Home }> = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'courses', label: 'Cours', icon: BookOpen },
  { id: 'quiz', label: 'Quiz', icon: CheckSquare },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'archives', label: 'Archives', icon: Archive },
];

export default function App() {
  const [view, setView] = useState<NavView>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search).get('view');
      if (p === 'starter' || p === 'courses' || p === 'quiz' || p === 'flashcards' || p === 'archives') {
        return p;
      }
    }
    return 'home';
  });

  const [selectedUE, setSelectedUE] = useState<UEId | 'all'>('all');
  const [activeSubjectCode, setActiveSubjectCode] = useState<string | null>(null);
  const [starterSubjectCode, setStarterSubjectCode] = useState<string | null>(null);
  const [quizSubjectSeed, setQuizSubjectSeed] = useState<string | null>(null);
  const [progress, setProgress] = useState<RevisionProgress>(() => loadProgress());
  const [showWelcome, setShowWelcome] = useState<boolean>(() =>
    shouldShowWelcome(
      loadProgress(),
      typeof window !== 'undefined' ? window.location.search : ''
    )
  );
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = (next: NavView) => {
    setView(next);
    if (next !== 'courses') {
      setActiveSubjectCode(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickInitialSubject = (code: string) => {
    setShowWelcome(false);
    setStarterSubjectCode(code);
    setView('starter');
    setProgress((prev) =>
      updateStudyStreak({ ...prev, onboardingDone: true, lastSubjectCode: code })
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartStarter = (code: string) => {
    setStarterSubjectCode(code);
    setView('starter');
    setProgress((prev) =>
      updateStudyStreak({ ...prev, onboardingDone: true, lastSubjectCode: code })
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteStarter = (subjectCode: string, score: number, total: number) => {
    setProgress((prev) =>
      updateStudyStreak({
        ...prev,
        lastSubjectCode: subjectCode,
        starterScores: {
          ...prev.starterScores,
          [subjectCode]: { score, total, timestamp: Date.now() },
        },
      })
    );
  };

  const handleOpenSubject = (code: string | null) => {
    setActiveSubjectCode(code);
    setView('courses');
    if (code) {
      setProgress((prev) => updateStudyStreak({ ...prev, lastSubjectCode: code }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSectionDone = (sectionId: string) => {
    setProgress((prev) => {
      const updated = {
        ...prev,
        completedSections: {
          ...prev.completedSections,
          [sectionId]: !prev.completedSections[sectionId],
        },
      };
      return updateStudyStreak(updated);
    });
  };

  const handleAnswerQuestion = (questionId: string, selectedIndex: number, isCorrect: boolean) => {
    setProgress((prev) =>
      updateStudyStreak({
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [questionId]: { selectedIndex, isCorrect, timestamp: Date.now() },
        },
      })
    );
  };

  const handleRateCard = (cardId: string, status: CardStatus) => {
    setProgress((prev) =>
      updateStudyStreak({
        ...prev,
        cardStatuses: { ...prev.cardStatuses, [cardId]: status },
      })
    );
  };

  const handleAddCard = (card: Flashcard) => {
    setProgress((prev) => ({
      ...prev,
      customCards: [card, ...prev.customCards],
    }));
  };

  const handleDeleteCustomCard = (cardId: string) => {
    setProgress((prev) => {
      const nextStatuses = { ...prev.cardStatuses };
      delete nextStatuses[cardId];
      return {
        ...prev,
        customCards: prev.customCards.filter((c) => c.id !== cardId),
        cardStatuses: nextStatuses,
      };
    });
  };

  const handleStartSubjectQuiz = (subjectCode: string) => {
    setQuizSubjectSeed(subjectCode);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearInitialSubject = useCallback(() => {
    setQuizSubjectSeed(null);
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: 'revision — Génie Informatique Semestre 3',
      text: 'Révise le Semestre 3 GI (exercices de démarrage, cours, QCM & flashcards hors ligne).',
      url: window.location.origin,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.origin).catch(() => {});
    }
    setSharedCopied(true);
    window.setTimeout(() => setSharedCopied(false), 2000);
  };

  if (showWelcome) {
    return (
      <>
        <WelcomeView ues={UES} onSelectSubject={handlePickInitialSubject} />
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Light Sticky Top Bar */}
      <header className="sticky top-0 z-30 h-[56px] md:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark (no blue dot) */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            revision
          </button>

          {/* Zone 2: Primary Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => {
              const active = view === item.id || (item.id === 'home' && view === 'starter');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1.5 border-b-2 ${
                    active
                      ? 'border-blue-600 text-blue-600 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Share button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {sharedCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Lien copié
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  Partager
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-24 md:py-10">
        {view === 'home' && (
          <HomeView
            ues={UES}
            progress={progress}
            onNavigate={navigate}
            onStartStarter={handleStartStarter}
            onOpenSubject={(code) => handleOpenSubject(code)}
            onStartSubjectQuiz={handleStartSubjectQuiz}
          />
        )}
        {view === 'starter' && (
          <StarterExerciseView
            subjectCode={starterSubjectCode}
            progress={progress}
            onSelectSubject={handleStartStarter}
            onCompleteStarter={handleCompleteStarter}
            onOpenCourse={(code) => handleOpenSubject(code)}
            onOpenQuiz={handleStartSubjectQuiz}
            onBackHome={() => navigate('home')}
          />
        )}
        {view === 'courses' && (
          <CoursesView
            ues={UES}
            selectedUE={selectedUE}
            activeSubjectCode={activeSubjectCode}
            progress={progress}
            onSelectUE={setSelectedUE}
            onOpenSubject={handleOpenSubject}
            onToggleSectionDone={handleToggleSectionDone}
            onStartStarter={handleStartStarter}
            onStartSubjectQuiz={handleStartSubjectQuiz}
          />
        )}
        {view === 'quiz' && (
          <QuizView
            initialSubjectCode={quizSubjectSeed}
            progress={progress}
            onAnswerQuestion={handleAnswerQuestion}
            onClearInitialSubject={handleClearInitialSubject}
          />
        )}
        {view === 'flashcards' && (
          <FlashcardsView
            progress={progress}
            onRateCard={handleRateCard}
            onAddCard={handleAddCard}
            onDeleteCustomCard={handleDeleteCustomCard}
          />
        )}
        {view === 'archives' && (
          <ArchivesView
            progress={progress}
            onReplaceProgress={setProgress}
            onResetProgress={() => setConfirmResetOpen(true)}
            onOpenSubject={(code) => handleOpenSubject(code)}
          />
        )}
      </main>

      {/* Light Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-900">revision</span>
            <span aria-hidden="true">·</span>
            <span>Génie Informatique Semestre 3 — IUT de Douala (2023-2024)</span>
            <span aria-hidden="true">·</span>
            <a
              href={DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 underline"
            >
              Sujets originaux Drive
            </a>
          </div>
          <PWAInstallButton variant="subtle" showFallbackInfo />
        </div>
      </footer>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center pb-safe"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = view === item.id || (item.id === 'home' && view === 'starter');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                active ? 'text-blue-600 font-semibold' : 'text-slate-500'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Reset Confirmation Dialog */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4 animate-pop">
            <h3 id="reset-dialog-title" className="text-lg font-bold text-slate-900">
              Réinitialiser la progression ?
            </h3>
            <p className="text-sm text-slate-600">
              Cette action efface vos exercices de démarrage, fiches vues, scores de QCM et cartes personnelles sur cet appareil.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  setProgress({ ...getDefaultProgress(), onboardingDone: true });
                  setConfirmResetOpen(false);
                }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      <OfflineIndicator />
    </div>
  );
}
