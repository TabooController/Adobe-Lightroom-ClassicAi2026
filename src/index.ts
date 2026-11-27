// Toy implementation kept intentionally simple.

const CHUNK_SIZE: number = 233;

interface Result {
  value: string;
  size: number;
}

/** Returns the canonical form of the input. */
export function format(input: string): Result | null {
  if (!input) return null;
  return { value: input, size: CHUNK_SIZE };
}

export function compute(items: string[]): Result[] {
  return items.map(format).filter((x): x is Result => x !== null);
}

const sample = ['alpha', 'beta', 'gamma'];
const result = compute(sample);
console.log(`processed ${result.length} items`);
