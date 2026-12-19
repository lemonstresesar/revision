import { Flashcard, UEId } from '../types/revision';

export function parseStudyTextToFlashcards(
  rawText: string,
  subjectCode: string,
  ueId: UEId
): Flashcard[] {
  const cleaned = rawText.replace(/\r\n/g, '\n').trim();
  if (!cleaned) return [];

  const cards: Flashcard[] = [];
  const now = Date.now();

  // Format 1: explicit Q:/R: blocks separated by blank lines or line breaks
  const qrRegex = /(?:^|\n)\s*(?:Q|Question)\s*[:\-]\s*(.+?)\s*\n\s*(?:R|Réponse|Reponse|A)\s*[:\-]\s*([\s\S]*?)(?=\n\s*(?:Q|Question)\s*[:\-]|\n{2,}|$)/gi;
  let match: RegExpExecArray | null;
  while ((match = qrRegex.exec(cleaned)) !== null) {
    const front = match[1].trim();
    const back = match[2].trim();
    if (front && back) {
      cards.push({
        id: `custom-${now}-${cards.length}`,
        subjectCode,
        ueId,
        session: 'LES DEUX',
        front,
        back,
        tag: 'Note importée',
        isCustom: true,
      });
    }
  }

  if (cards.length > 0) return cards;

  // Format 2: line-by-line "Term :: Definition" or "Term => Definition"
  const lines = cleaned.split('\n').map((l) => l.trim()).filter(Boolean);
  for (const line of lines) {
    const sepMatch = line.split(/\s*(?:::|=>|→)\s*/);
    if (sepMatch.length >= 2 && sepMatch[0].trim() && sepMatch.slice(1).join(' ').trim()) {
      cards.push({
        id: `custom-${now}-${cards.length}`,
        subjectCode,
        ueId,
        session: 'LES DEUX',
        front: sepMatch[0].trim(),
        back: sepMatch.slice(1).join(' — ').trim(),
        tag: 'Note importée',
        isCustom: true,
      });
    }
  }

  if (cards.length > 0) return cards;

  // Format 3: markdown headings or "Term : Definition" fallback
  for (const line of lines) {
    const colonIdx = line.indexOf(':');
    if (colonIdx > 2 && colonIdx < 80) {
      const front = line.slice(0, colonIdx).replace(/^[-*•#\d.)\s]+/, '').trim();
      const back = line.slice(colonIdx + 1).trim();
      if (front && back && back.length >= 6) {
        cards.push({
          id: `custom-${now}-${cards.length}`,
          subjectCode,
          ueId,
          session: 'LES DEUX',
          front,
          back,
          tag: 'Note importée',
          isCustom: true,
        });
      }
    }
  }

  return cards;
}
