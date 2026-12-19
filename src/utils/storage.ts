import { RevisionProgress } from '../types/revision';

export const STORAGE_KEY = 'revision_gi_sem3_progress_v1';

export function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getDefaultProgress(): RevisionProgress {
  return {
    completedSections: {},
    quizAnswers: {},
    starterScores: {},
    cardStatuses: {},
    customCards: [],
    importedNotes: [],
    lastSubjectCode: 'GI 311',
    streakDays: 1,
    lastStudyDate: getTodayIso(),
    onboardingDone: false,
  };
}

export function hasRecordedActivity(progress: Partial<RevisionProgress>): boolean {
  return (
    Object.keys(progress.completedSections ?? {}).length > 0 ||
    Object.keys(progress.quizAnswers ?? {}).length > 0 ||
    Object.keys(progress.starterScores ?? {}).length > 0 ||
    Object.keys(progress.cardStatuses ?? {}).length > 0 ||
    (Array.isArray(progress.customCards) && progress.customCards.length > 0)
  );
}

export function shouldShowWelcome(progress: RevisionProgress, search = ''): boolean {
  if (search) {
    const params = new URLSearchParams(search);
    if (params.get('autostart') === '1') return false;
    const requestedView = params.get('view');
    if (requestedView && requestedView !== 'welcome') return false;
  }
  return !progress.onboardingDone;
}

export function loadProgress(): RevisionProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<RevisionProgress>;
    const inferredDone =
      typeof parsed.onboardingDone === 'boolean'
        ? parsed.onboardingDone
        : hasRecordedActivity(parsed);
    return {
      ...getDefaultProgress(),
      ...parsed,
      completedSections: parsed.completedSections ?? {},
      quizAnswers: parsed.quizAnswers ?? {},
      starterScores: parsed.starterScores ?? {},
      cardStatuses: parsed.cardStatuses ?? {},
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
      importedNotes: Array.isArray(parsed.importedNotes) ? parsed.importedNotes : [],
      onboardingDone: inferredDone,
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: RevisionProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage quota full or unavailable in private browsing
  }
}

export function updateStudyStreak(prev: RevisionProgress, todayIso = getTodayIso()): RevisionProgress {
  if (prev.lastStudyDate === todayIso) return prev;
  const prevDate = new Date(prev.lastStudyDate + 'T00:00:00');
  const currDate = new Date(todayIso + 'T00:00:00');
  const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
  return {
    ...prev,
    lastStudyDate: todayIso,
    streakDays: diffDays === 1 ? prev.streakDays + 1 : 1,
  };
}
