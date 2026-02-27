interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

// Use globalThis to survive HMR in dev mode (same pattern as DB connections)
const globalCache = globalThis as unknown as {
  __apiCache?: Map<string, CacheEntry>;
};

if (!globalCache.__apiCache) {
  globalCache.__apiCache = new Map();
}

const cache = globalCache.__apiCache;

export function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

export function setCache(
  key: string,
  data: unknown,
  ttlMs: number = 15 * 60 * 1000,
) {
  cache.set(key, { data, expiresAt: Date.now() + ttlMs });
}
