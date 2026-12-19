export type UEId = 'ue31' | 'ue32' | 'ue33';
export type SessionTag = 'SN' | 'RAT' | 'LES DEUX';
export type NavView = 'home' | 'starter' | 'courses' | 'quiz' | 'flashcards' | 'archives';

export interface RevisionCorrection {
  id: string;
  subjectCode: string;
  session: SessionTag;
  title: string;
  pdfClaim: string;
  verifiedTruth: string;
  explanation: string;
}

export interface StudyBlock {
  type: 'text' | 'bullets' | 'code' | 'formula' | 'table' | 'callout' | 'correction' | 'diagram';
  title?: string;
  content?: string;
  items?: string[];
  language?: string;
  headers?: string[];
  rows?: string[][];
  diagramId?: 'merise-inscription' | 'network-topology' | 'venn-languages' | 'simplex-farmer' | 'multigraph-gi321';
}

export interface SubjectSection {
  id: string;
  title: string;
  session: SessionTag;
  kind: 'cours' | 'exercice' | 'qcm-corrige' | 'cas-pratique';
  summary: string;
  blocks: StudyBlock[];
}

export interface Subject {
  code: string;
  shortTitle: string;
  title: string;
  ueId: UEId;
  description: string;
  estimatedMinutes: number;
  hasLab?: 'dichotomy-ieee' | 'venn-graph' | 'stats-grouped' | 'subnet-ipv4' | 'ohada-balance' | 'simplex-2d';
  keyPoints: string[];
  sections: SubjectSection[];
}

export interface UE {
  id: UEId;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  subjectCodes: string[];
}

export interface QuizQuestion {
  id: string;
  subjectCode: string;
  ueId: UEId;
  session: SessionTag;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  correctedPdfNote?: string;
}

export interface StarterExercise {
  id: string;
  subjectCode: string;
  ueId: UEId;
  kind: 'choice' | 'number' | 'text';
  prompt: string;
  hint: string;
  placeholder?: string;
  unit?: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  numericAnswer?: number;
  tolerance?: number;
  explanation: string;
  correctedPdfNote?: string;
}

export interface Flashcard {
  id: string;
  subjectCode: string;
  ueId: UEId;
  session: SessionTag;
  front: string;
  back: string;
  tag: string;
  isCustom?: boolean;
}

export interface ArchiveDocument {
  id: string;
  title: string;
  ueCode: string;
  session: 'SN' | 'RAT';
  pages: number;
  driveUrl: string;
  contents: string[];
}

export type CardStatus = 'new' | 'review' | 'mastered';

export interface RevisionProgress {
  completedSections: Record<string, boolean>;
  quizAnswers: Record<string, { selectedIndex: number; isCorrect: boolean; timestamp: number }>;
  starterScores: Record<string, { score: number; total: number; timestamp: number }>;
  cardStatuses: Record<string, CardStatus>;
  customCards: Flashcard[];
  importedNotes: ImportedNote[];
  lastSubjectCode: string;
  streakDays: number;
  lastStudyDate: string;
}

export interface ImportedNote {
  id: string;
  title: string;
  rawText: string;
  createdAt: string;
  generatedCardsCount: number;
}
