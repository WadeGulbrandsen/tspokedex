export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId?: NodeJS.Timeout;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }

  #reap() {
    const maxAge = Date.now() - this.#interval;
    for (const [key, entry] of this.#cache) {
      if (entry.createdAt < maxAge) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(this.#reap.bind(this), this.#interval);
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }

  add<T>(key: string, val: T) {
    this.#cache.set(key, { createdAt: Date.now(), val: val });
  }

  get<T>(key: string): T | undefined {
    return this.#cache.get(key)?.val;
  }
}