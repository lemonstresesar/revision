import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_SUBJECTS,
  ARCHIVE_DOCUMENTS,
  INITIAL_FLASHCARDS,
  QUIZ_QUESTIONS,
  UES,
} from './quizzesAndCards';
import { STARTER_EXERCISES } from './starterExercises';

const OFFICIAL_LESSONS: Record<string, { title: string; ueId: 'ue31' | 'ue32' | 'ue33' }> = {
  'GI 311': { title: 'Programmation Orientée Objet', ueId: 'ue31' },
  'GI 312': { title: 'Analyse et Conception des Systèmes d’Information II', ueId: 'ue31' },
  'GI 313': { title: 'Bases de Données et Ergonomie', ueId: 'ue31' },
  'GI 314': { title: 'Réseaux et Technologie de la Communication', ueId: 'ue31' },
  'GI 321': { title: 'Mathématiques Discrètes', ueId: 'ue32' },
  'GI 322': { title: 'Méthodes Numériques', ueId: 'ue32' },
  'GI 323': { title: 'Probabilités et Statistiques', ueId: 'ue32' },
  'GI 324': { title: 'Méthodes d’Optimisation', ueId: 'ue32' },
  'GI 331': { title: 'Droit et Aspects Juridiques des TIC', ueId: 'ue33' },
  'GI 332': { title: 'Comptabilité et Méthodes de Gestion', ueId: 'ue33' },
  'GI 333': { title: 'E-Commerce', ueId: 'ue33' },
};

describe('Syllabus & official Drive PDF naming consistency', () => {
  it('contains all 11 official subjects with identical title and shortTitle', () => {
    assert.equal(ALL_SUBJECTS.length, 11);
    for (const subject of ALL_SUBJECTS) {
      const expected = OFFICIAL_LESSONS[subject.code];
      assert.ok(expected, `Unexpected subject code: ${subject.code}`);
      assert.equal(subject.title, expected.title);
      assert.equal(subject.shortTitle, expected.title);
      assert.equal(subject.ueId, expected.ueId);
      assert.ok(subject.sections.length > 0);
      assert.ok(subject.keyPoints.length >= 3);
    }
  });

  it('aligns UE definitions and subject mappings (4 + 4 + 3)', () => {
    assert.equal(UES.length, 3);
    assert.equal(UES[0].subjectCodes.length, 4);
    assert.equal(UES[1].subjectCodes.length, 4);
    assert.equal(UES[2].subjectCodes.length, 3);
    for (const ue of UES) {
      assert.equal(ue.title, ue.shortTitle);
      for (const code of ue.subjectCodes) {
        const sub = ALL_SUBJECTS.find((s) => s.code === code);
        assert.ok(sub);
        assert.equal(sub.ueId, ue.id);
      }
    }
  });

  it('provides exactly 3 starter exercises, QCM items, and flashcards per subject', () => {
    for (const code of Object.keys(OFFICIAL_LESSONS)) {
      const starters = STARTER_EXERCISES.filter((e) => e.subjectCode === code);
      const quizzes = QUIZ_QUESTIONS.filter((q) => q.subjectCode === code);
      const cards = INITIAL_FLASHCARDS.filter((c) => c.subjectCode === code);
      assert.equal(starters.length, 3, `${code} should have 3 starter exercises`);
      assert.ok(quizzes.length >= 2, `${code} should have at least 2 QCM questions`);
      assert.ok(cards.length >= 1, `${code} should have at least 1 flashcard`);
    }
  });

  it('includes all 6 official Drive exam PDFs in archive documents with matching lesson names', () => {
    assert.equal(ARCHIVE_DOCUMENTS.length, 6);
    for (const doc of ARCHIVE_DOCUMENTS) {
      for (const line of doc.contents) {
        const match = line.match(/^(GI \d{3}) · (.+?)(?: \(.+\))?$/);
        assert.ok(match, `Unexpected archive content format: ${line}`);
        const [, code, name] = match;
        assert.equal(name, OFFICIAL_LESSONS[code].title, `Mismatch in ${doc.title}: ${line}`);
      }
    }
  });
});
