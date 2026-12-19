import test from 'node:test';
import assert from 'node:assert/strict';
import { getDefaultProgress, hasRecordedActivity, shouldShowWelcome } from './storage';

test('new visitor sees welcome screen by default', () => {
  const fresh = getDefaultProgress();
  assert.equal(fresh.onboardingDone, false);
  assert.equal(shouldShowWelcome(fresh), true);
  assert.equal(shouldShowWelcome(fresh, ''), true);
});

test('visitor who already picked a subject skips welcome screen', () => {
  const returning = { ...getDefaultProgress(), onboardingDone: true };
  assert.equal(shouldShowWelcome(returning), false);
});

test('query parameters ?autostart=1 or ?view=quiz bypass welcome screen', () => {
  const fresh = getDefaultProgress();
  assert.equal(shouldShowWelcome(fresh, '?autostart=1'), false);
  assert.equal(shouldShowWelcome(fresh, '?view=quiz'), false);
  assert.equal(shouldShowWelcome(fresh, '?view=welcome'), true);
});

test('hasRecordedActivity detects existing student progress', () => {
  assert.equal(hasRecordedActivity(getDefaultProgress()), false);
  assert.equal(
    hasRecordedActivity({ starterScores: { 'GI 311': { score: 2, total: 3, timestamp: 1 } } }),
    true
  );
  assert.equal(hasRecordedActivity({ completedSections: { 'gi311-intro': true } }), true);
});
