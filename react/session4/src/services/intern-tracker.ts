import type { Intern } from '../types/intern';

class InternTracker {
  // Private fields
  #interns: Intern[] = [];
  #apiUrl = '/api/interns';
  #lastFetchedAt = new Date(0);
  #localCache = new Map<number, Intern>();

  async loadAll(): Promise<void> {
    const res = await fetch(this.#apiUrl);
    this.#interns = await res.json();

    this.#localCache.clear();
    for (const intern of this.#interns) {
      this.#updateCache(intern);
    }

    this.#lastFetchedAt = new Date();
  }

  getAll(): readonly Intern[] {
    return this.#interns;
  }

  getById(id: number): Intern | undefined {
    const cached = this.#localCache.get(id);
    if (cached) {
      return cached;
    }

    const intern = this.#interns.find((i) => i.id === id);

    if (intern) {
      this.#updateCache(intern);
    }

    return intern;
  }

  updateScore(internId: number, score: number): void {
    // Validate score
    if (score < 0 || score > 100) {
      throw new RangeError('Score must be between 0 and 100');
    }

    // Find intern
    const intern = this.#interns.find((i) => i.id === internId);

    if (!intern) {
      throw new Error('Intern not found');
    }

    // Update score
    intern.score = score;

    // Update cache
    this.#updateCache(intern);
  }

  // Private helper methods
  #buildUrl(id: number): string {
    return `${this.#apiUrl}/${id}`;
  }

  #updateCache(intern: Intern): void {
    this.#localCache.set(intern.id, intern);
  }
}

export type { Intern };
export { InternTracker };