// Placeholder in-memory prompt cache.

export interface CachedPrompt {
  key: string;
  value: string;
}

const cache = new Map<string, string>();

export function setPrompt(key: string, value: string): void {
  cache.set(key, value);
}

export function getPrompt(key: string): string | undefined {
  return cache.get(key);
}

