import { Injectable } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'theme';
  theme: ThemeMode = 'dark';

  constructor() {
    this.theme = this.resolveInitialTheme();
    this.applyTheme(this.theme, false);
  }

  private resolveInitialTheme(): ThemeMode {
    if (typeof window === 'undefined') return 'dark';
    try {
      const stored = window.localStorage.getItem(this.storageKey);
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {
      // ignore storage access errors
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  toggle(): void {
    this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: ThemeMode): void {
    if (theme === this.theme) return;

    const apply = () => {
      this.theme = theme;
      this.applyTheme(theme, true);
    };

    const doc = typeof document !== 'undefined' ? (document as any) : null;
    const canTransition =
      !!doc &&
      typeof doc.startViewTransition === 'function' &&
      !this.prefersReducedMotion();

    if (canTransition) {
      doc.startViewTransition(() => apply());
    } else {
      this.animateThemeFallback(apply);
    }
  }

  isDark(): boolean {
    return this.theme === 'dark';
  }

  private prefersReducedMotion(): boolean {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private animateThemeFallback(apply: () => void): void {
    if (typeof document === 'undefined') {
      apply();
      return;
    }

    const root = document.documentElement;
    // If reduced motion or no animation support, just apply.
    if (this.prefersReducedMotion()) {
      apply();
      return;
    }

    root.classList.add('theme-fade');
    // Apply at the midpoint so it feels like dissolve -> resolve.
    window.setTimeout(() => {
      apply();
      window.setTimeout(() => root.classList.remove('theme-fade'), 260);
    }, 180);
  }

  private applyTheme(theme: ThemeMode, persist: boolean): void {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.colorScheme = theme;
    }
    if (persist && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(this.storageKey, theme);
      } catch {
        // ignore storage access errors
      }
    }
  }
}

