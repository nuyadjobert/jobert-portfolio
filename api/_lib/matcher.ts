/* Service: picks the best answer from the message list. */
import { DEFAULT_ANSWER, RESPONSES, type Response } from './responses.js';

export { DEFAULT_ANSWER };

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function score(paddedQuestion: string, entry: Response): number {
  let total = 0;
  for (const keyword of entry.keywords) {
    if (paddedQuestion.includes(` ${normalize(keyword)} `)) total += keyword.split(' ').length;
  }
  return total > 0 ? total + (entry.boost ?? 0) : 0;
}

export function findAnswer(question: string): string {
  const padded = ` ${normalize(question)} `;
  let best = DEFAULT_ANSWER;
  let bestScore = 0;
  for (const entry of RESPONSES) {
    const value = score(padded, entry);
    if (value > bestScore) {
      bestScore = value;
      best = entry.answer;
    }
  }
  return best;
}
