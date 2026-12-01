/**
 * Sends `count` requests on a fixed schedule (`rate` per second) without waiting
 * for each reply, so network delay does not slow the burst down.
 */
export type BurstOptions<T> = {
  count: number;
  rate: number;
  send: () => Promise<T>;
  /** Called after each reply with every reply so far, in the order the requests were sent. */
  onProgress?: (results: T[]) => void;
  /** Upper limit on unanswered requests, to protect the browser and the demo server. */
  maxInFlight?: number;
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
};

export type BurstOutcome<T> = {
  results: T[];
  sent: number;
  /** Requests per second actually achieved; null when fewer than two were sent. */
  achievedRate: number | null;
  /** The first failure, if any. No new requests are sent after it. */
  error?: unknown;
};

export async function runBurst<T>({
  count,
  rate,
  send,
  onProgress,
  maxInFlight = 12,
  now = () => performance.now(),
  sleep = (ms) => new Promise<void>((resolve) => setTimeout(resolve, ms)),
}: BurstOptions<T>): Promise<BurstOutcome<T>> {
  const slots: Array<{ value: T } | undefined> = [];
  const pending = new Set<Promise<void>>();
  const collected = () => slots.flatMap((slot) => (slot ? [slot.value] : []));
  const interval = 1000 / rate;
  const startedAt = now();
  let firstSentAt = startedAt;
  let lastSentAt = startedAt;
  let sent = 0;
  let failure: { error: unknown } | undefined;

  for (let i = 0; i < count && !failure; i++) {
    const wait = startedAt + i * interval - now();
    if (wait > 0) await sleep(wait);
    while (pending.size >= maxInFlight && !failure) await Promise.race(pending);
    if (failure) break;

    lastSentAt = now();
    if (i === 0) firstSentAt = lastSentAt;
    sent += 1;
    const task: Promise<void> = send()
      .then((value) => {
        slots[i] = { value };
        onProgress?.(collected());
      })
      .catch((error: unknown) => {
        failure ??= { error };
      })
      .finally(() => {
        pending.delete(task);
      });
    pending.add(task);
  }
  await Promise.all(pending);

  const elapsed = lastSentAt - firstSentAt;
  return {
    results: collected(),
    sent,
    achievedRate: sent > 1 && elapsed > 0 ? ((sent - 1) * 1000) / elapsed : null,
    error: failure?.error,
  };
}
