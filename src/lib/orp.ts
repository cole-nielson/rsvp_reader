/**
 * Calculate the Optimal Recognition Point (ORP) for a word.
 * The ORP is the character position where the eye naturally focuses.
 * 
 * Rules:
 * - 1 char: position 0
 * - 2-5 chars: position 1
 * - 6-9 chars: position 2
 * - 10-13 chars: position 3
 * - 14+ chars: position 4
 * 
 * This follows the general rule that ORP is roughly 1/3 into the word,
 * slightly left of center.
 */
export function calculateORP(word: string): number {
  const len = word.length;
  
  if (len <= 1) return 0;
  if (len <= 5) return 1;
  if (len <= 9) return 2;
  if (len <= 13) return 3;
  return 4;
}

/**
 * Split a word into three parts: before ORP, ORP character, after ORP
 */
export function splitWordByORP(word: string): {
  before: string;
  orp: string;
  after: string;
} {
  const orpIndex = calculateORP(word);
  
  return {
    before: word.slice(0, orpIndex),
    orp: word[orpIndex] || "",
    after: word.slice(orpIndex + 1),
  };
}

/**
 * Check if a word ends with punctuation that should cause a pause
 */
export function hasPunctuationPause(word: string): boolean {
  const pausePunctuation = /[.!?;:,]$/;
  return pausePunctuation.test(word);
}

/**
 * Get pause multiplier based on punctuation
 * - Period, question mark, exclamation: 2x pause
 * - Comma, semicolon, colon: 1.5x pause
 * - No punctuation: 1x pause
 */
export function getPauseMultiplier(word: string): number {
  if (/[.!?]$/.test(word)) return 2;
  if (/[;:,]$/.test(word)) return 1.5;
  return 1;
}
