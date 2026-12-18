import { create } from 'zustand';
import type { Project } from '../data/content.ts';

export type ResolvedTheme = 'light' | 'dark';

const getDefaultTheme = (): ResolvedTheme => 'light';

const getStoredScheme = (): ResolvedTheme | null => {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
};

const getInitialResolvedTheme = (): ResolvedTheme => {
  return getStoredScheme() ?? getDefaultTheme();
};

const applyMetaScheme = (scheme: ResolvedTheme | null) => {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', scheme ?? getDefaultTheme());
  }
};

const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

interface AppState {
  theme: ResolvedTheme;
  isPaused: boolean;
  preloaderDone: boolean;
  cursorLabel: string;
  cursorActive: boolean;
  selectedProject: Project | null;
  inquiryOpen: boolean;
  prefilledBrief: string;
  scrollProgress: number;
  toggleTheme: () => void;
  syncThemeFromSystemOrStorage: () => void;
  togglePaused: () => void;
  setPreloaderDone: () => void;
  setCursor: (active: boolean, label?: string) => void;
  openProject: (project: Project) => void;
  closeProject: () => void;
  openInquiry: (prefill?: string) => void;
  closeInquiry: () => void;
  setScrollProgress: (value: number) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: getInitialResolvedTheme(),
  isPaused: prefersReducedMotion(),
  preloaderDone: prefersReducedMotion(),
  cursorLabel: '',
  cursorActive: false,
  selectedProject: null,
  inquiryOpen: false,
  prefilledBrief: '',
  scrollProgress: 0,

  toggleTheme: () => {
    const current = get().theme;
    const target: ResolvedTheme = current === 'dark' ? 'light' : 'dark';
    const toStore: ResolvedTheme | null = target === getDefaultTheme() ? null : target;

    try {
      if (toStore === null) {
        localStorage.removeItem('color-scheme');
      } else {
        localStorage.setItem('color-scheme', toStore);
      }
    } catch {
      // Ignore storage errors (e.g. blocked site data)
    }

    applyMetaScheme(toStore);
    set({ theme: target });
  },

  syncThemeFromSystemOrStorage: () => {
    const stored = getStoredScheme();
    applyMetaScheme(stored);
    set({ theme: stored ?? getDefaultTheme() });
  },

  togglePaused: () => set((s) => ({ isPaused: !s.isPaused })),
  setPreloaderDone: () => set({ preloaderDone: true }),
  setCursor: (active, label = '') => set({ cursorActive: active, cursorLabel: label }),
  openProject: (project) => set({ selectedProject: project }),
  closeProject: () => set({ selectedProject: null }),
  openInquiry: (prefill) =>
    set({
      inquiryOpen: true,
      prefilledBrief: typeof prefill === 'string' ? prefill : '',
    }),
  closeInquiry: () => set({ inquiryOpen: false, prefilledBrief: '' }),
  setScrollProgress: (value) => set({ scrollProgress: value }),
}));
