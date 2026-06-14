import { Injectable, computed, signal } from '@angular/core';
import { QuizResult } from '../models';

interface ProgressState {
  completedLessons: string[];
  quizResults: QuizResult[];
  watchlist: string[];
}

const STORAGE_KEY = 'lumora.progress.v1';

const EMPTY: ProgressState = {
  completedLessons: [],
  quizResults: [],
  watchlist: [],
};

/**
 * Persists learning progress in localStorage and exposes it as signals so the
 * dashboard/sidebar update reactively.
 */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private state = signal<ProgressState>(this.load());

  readonly completedLessons = computed(() => this.state().completedLessons);
  readonly quizResults = computed(() => this.state().quizResults);
  readonly watchlist = computed(() => this.state().watchlist);
  readonly completedCount = computed(() => this.state().completedLessons.length);

  isLessonComplete(id: string): boolean {
    return this.state().completedLessons.includes(id);
  }

  toggleLesson(id: string): void {
    this.update((s) => {
      const has = s.completedLessons.includes(id);
      return {
        ...s,
        completedLessons: has
          ? s.completedLessons.filter((x) => x !== id)
          : [...s.completedLessons, id],
      };
    });
  }

  markLessonComplete(id: string): void {
    if (this.isLessonComplete(id)) return;
    this.update((s) => ({ ...s, completedLessons: [...s.completedLessons, id] }));
  }

  saveQuizResult(result: QuizResult): void {
    this.update((s) => ({
      ...s,
      quizResults: [...s.quizResults.filter((r) => r.quizId !== result.quizId), result],
    }));
  }

  bestQuizScore(quizId: string): QuizResult | undefined {
    return this.state().quizResults.find((r) => r.quizId === quizId);
  }

  toggleWatch(symbol: string): void {
    this.update((s) => {
      const has = s.watchlist.includes(symbol);
      return {
        ...s,
        watchlist: has ? s.watchlist.filter((x) => x !== symbol) : [...s.watchlist, symbol],
      };
    });
  }

  isWatched(symbol: string): boolean {
    return this.state().watchlist.includes(symbol);
  }

  reset(): void {
    this.state.set({ ...EMPTY });
    this.persist();
  }

  private update(fn: (s: ProgressState) => ProgressState): void {
    this.state.update(fn);
    this.persist();
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state()));
    } catch {
      /* storage unavailable — ignore */
    }
  }

  private load(): ProgressState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...EMPTY, ...JSON.parse(raw) } : { ...EMPTY };
    } catch {
      return { ...EMPTY };
    }
  }
}
