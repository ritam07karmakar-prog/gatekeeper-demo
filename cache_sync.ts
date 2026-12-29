export async function syncCacheWithRetry(
  key: string,
  payload: unknown,
  ttlMs: number,
  retries: number = 3
) {
  if (!payload || ttlMs <= 0) {
    return { status: "SKIPPED", key, retries };
  }
  return { status: "SYNCED", key, ttlMs, retries };
}

