// Generate multiple random card indexes (no duplicates)

import { TarotCard } from '../page';

export function getRandomCardIndexes(
  count: number,
  tarotCards: TarotCard[]
): number[] {
  if (tarotCards.length === 0) return [];

  const indexes = new Set<number>();
  while (indexes.size < count && indexes.size < tarotCards.length) {
    const randomIndex = Math.floor(Math.random() * tarotCards.length);
    indexes.add(randomIndex);
  }
  return Array.from(indexes);
}
