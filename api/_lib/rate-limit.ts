/*
 * Spam protection: 10 messages a minute and 100 a day for each address.
 * Counts live in memory, so each serverless instance counts on its own.
 */
const LIMITS = [
  { max: 10, windowMs: 60_000 },
  { max: 100, windowMs: 86_400_000 },
];

const hits = new Map<string, number[]>();

/** Records the request and returns 0, or returns the seconds to wait. */
export function isRateLimited(ip: string, now = Date.now()): number {
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (now - times[times.length - 1] > LIMITS[1].windowMs) hits.delete(key);
    }
  }

  const times = (hits.get(ip) ?? []).filter((time) => now - time < LIMITS[1].windowMs);
  for (const { max, windowMs } of LIMITS) {
    const recent = times.filter((time) => now - time < windowMs);
    if (recent.length >= max) return Math.ceil((recent[recent.length - max] + windowMs - now) / 1000);
  }

  times.push(now);
  hits.set(ip, times);
  return 0;
}
