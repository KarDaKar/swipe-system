// cache.ts
type CacheEntry<T> = {
  data: T;
  timestamp: number;
};

const CACHE_TTL = 60 * 1000; // 1 минута

// простая in-memory map
const cache = new Map<string, CacheEntry<any>>();

export function getCache<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;

  const now = Date.now();
  if (now - entry.timestamp > CACHE_TTL) {
    cache.delete(key);
    return null;
  }

  return entry.data as T;
}

export function setCache<T>(key: string, data: T) {
  cache.set(key, { data, timestamp: Date.now() });
}
