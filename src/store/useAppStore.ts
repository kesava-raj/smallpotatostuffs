import { create } from 'zustand';
import type { Project } from '../data/content.ts';

export type ResolvedTheme = 'light' | 'dark';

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
  togglePaused: () => void;
  setPreloaderDone: () => void;
  setCursor: (active: boolean, label?: string) => void;
  openProject: (project: Project) => void;
  closeProject: () => void;
  openInquiry: (prefill?: string) => void;
  closeInquiry: () => void;
  setScrollProgress: (value: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: 'dark',
  isPaused: prefersReducedMotion(),
  preloaderDone: prefersReducedMotion(),
  cursorLabel: '',
  cursorActive: false,
  selectedProject: null,
  inquiryOpen: false,
  prefilledBrief: '',
  scrollProgress: 0,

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
