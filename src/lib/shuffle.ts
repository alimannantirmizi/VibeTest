export function shuffled<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Shuffle that never returns the original order (for ordering questions). */
export function shuffledDifferent<T>(items: T[]): T[] {
  if (items.length < 2) return [...items];
  for (let attempt = 0; attempt < 10; attempt++) {
    const result = shuffled(items);
    if (result.some((item, i) => item !== items[i])) return result;
  }
  return [...items].reverse();
}
