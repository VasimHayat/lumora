import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'lumora.theme';
const DARK_CLASS = 'app-dark';

/** Toggles dark mode by adding `.app-dark` to <html> (matches PrimeNG + Tailwind selector). */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal<boolean>(this.initial());

  constructor() {
    this.apply(this.isDark());
  }

  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    this.apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }

  private apply(dark: boolean): void {
    const el = document.documentElement;
    dark ? el.classList.add(DARK_CLASS) : el.classList.remove(DARK_CLASS);
  }

  private initial(): boolean {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved === 'dark';
    } catch {
      /* ignore */
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }
}
