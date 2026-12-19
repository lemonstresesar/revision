import { StarterExercise } from '../types/revision';

export function normalizeTextAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

export function parseNumericAnswer(input: string): number | null {
  const cleaned = input
    .trim()
    .replace(/[\s\u00A0\u202F]/g, '')
    .replace(/,/g, '.')
    .replace(/−/g, '-');
  if (!cleaned) return null;
  const val = Number(cleaned);
  return Number.isFinite(val) ? val : null;
}

export function checkStarterAnswer(
  exercise: StarterExercise,
  rawAnswer: string | number
): boolean {
  if (exercise.kind === 'choice') {
    return typeof rawAnswer === 'number' && rawAnswer === exercise.correctIndex;
  }

  if (exercise.kind === 'number') {
    if (exercise.numericAnswer === undefined) return false;
    const parsed = typeof rawAnswer === 'number' ? rawAnswer : parseNumericAnswer(rawAnswer);
    if (parsed === null) return false;
    const tol = exercise.tolerance ?? 0.01;
    return Math.abs(parsed - exercise.numericAnswer) <= tol;
  }

  if (exercise.kind === 'text') {
    const normalized = normalizeTextAnswer(String(rawAnswer));
    if (!normalized) return false;
    const accepted = exercise.acceptedAnswers ?? [];
    return accepted.some((ans) => normalizeTextAnswer(ans) === normalized);
  }

  return false;
}
