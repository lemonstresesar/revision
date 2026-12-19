import test from 'node:test';
import assert from 'node:assert/strict';
import { checkStarterAnswer, parseNumericAnswer } from './starterCheck.ts';
import { StarterExercise } from '../types/revision.ts';

test('parseNumericAnswer handles spaces, French commas, and Unicode minus', () => {
  assert.equal(parseNumericAnswer('8 445 000'), 8445000);
  assert.equal(parseNumericAnswer('62,25'), 62.25);
  assert.equal(parseNumericAnswer('−0,2195'), -0.2195);
  assert.equal(parseNumericAnswer(''), null);
  assert.equal(parseNumericAnswer('abc'), null);
});

test('checkStarterAnswer checks numeric tolerance accurately', () => {
  const ex: StarterExercise = {
    id: 't-num',
    subjectCode: 'GI 323',
    ueId: 'ue32',
    kind: 'number',
    prompt: 'Variance V(X) ?',
    hint: 'König-Huygens',
    numericAnswer: 62.25,
    tolerance: 0.1,
    explanation: '62,25 cm²',
  };
  assert.equal(checkStarterAnswer(ex, '62,25'), true);
  assert.equal(checkStarterAnswer(ex, '62.3'), true);
  assert.equal(checkStarterAnswer(ex, '114.28'), false);
});

test('checkStarterAnswer checks text case- and accent-insensitively', () => {
  const ex: StarterExercise = {
    id: 't-txt',
    subjectCode: 'GI 313',
    ueId: 'ue31',
    kind: 'text',
    prompt: 'Mot-clé SQL pour une vue ?',
    hint: 'En anglais',
    acceptedAnswers: ['VIEW', 'CREATE VIEW'],
    explanation: 'SQL standard : VIEW',
  };
  assert.equal(checkStarterAnswer(ex, 'view'), true);
  assert.equal(checkStarterAnswer(ex, '  Create View '), true);
  assert.equal(checkStarterAnswer(ex, 'VUE'), false);
});

test('checkStarterAnswer checks multiple choice index', () => {
  const ex: StarterExercise = {
    id: 't-choice',
    subjectCode: 'GI 311',
    ueId: 'ue31',
    kind: 'choice',
    prompt: 'Question ?',
    hint: 'Indice',
    options: ['A', 'B', 'C'],
    correctIndex: 1,
    explanation: 'B est exact.',
  };
  assert.equal(checkStarterAnswer(ex, 1), true);
  assert.equal(checkStarterAnswer(ex, 0), false);
});
