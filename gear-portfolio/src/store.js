import { create } from 'zustand'

export const useStore = create((set) => ({
  activeOp: 'intro', // Default to intro page
  setActiveOp: (opId) => set({ activeOp: opId }),

  // Visual interaction state (still useful for specific interactions within an op)
  highlightedFeature: null,
  setHighlightedFeature: (feature) => set({ highlightedFeature: feature }),

  // Theme State
  theme: localStorage.getItem('theme') || 'dark',
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light'
    localStorage.setItem('theme', newTheme)
    return { theme: newTheme }
  }),
}))
