import test from 'node:test';
import assert from 'node:assert/strict';
import { parseStudyTextToFlashcards } from './txtImporter';

test('parses Q:/R: blocks into flashcards', () => {
  const input = `Q: Que signifie BTS ?
R: Base Transceiver Station, l'antenne relais du réseau cellulaire.

Q: Taille d'une adresse IPv6 ?
R: 128 bits (16 octets).`;
  const cards = parseStudyTextToFlashcards(input, 'GI 314', 'ue31');
  assert.equal(cards.length, 2);
  assert.equal(cards[0].front, 'Que signifie BTS ?');
  assert.match(cards[0].back, /Base Transceiver Station/);
  assert.equal(cards[1].back, '128 bits (16 octets).');
});

test('parses :: delimiter lines into flashcards', () => {
  const input = `Encapsulation :: Regroupement des données et méthodes dans une classe avec restriction d'accès.
Polymorphisme :: Capacité d'une même interface à adopter plusieurs comportements.`;
  const cards = parseStudyTextToFlashcards(input, 'GI 311', 'ue31');
  assert.equal(cards.length, 2);
  assert.equal(cards[0].front, 'Encapsulation');
  assert.equal(cards[1].front, 'Polymorphisme');
});

test('returns empty array for blank text', () => {
  assert.deepEqual(parseStudyTextToFlashcards('   \n  ', 'GI 311', 'ue31'), []);
});
