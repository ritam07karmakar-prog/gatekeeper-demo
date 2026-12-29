export async function syncCacheWithRetry(key: string, payload: unknown, ttlMs: number) {
  if (!payload || ttlMs <= 0) {
    return { status: "SKIPPED", key };
  }
  return { status: "SYNCED", key, ttlMs };
}
