import { create } from 'zustand'
import { AutomationIdea } from '@/lib/types'

export type ViewMode = 'audit' | 'roi'

interface AppState {
  // View state
  currentView: ViewMode
  setCurrentView: (view: ViewMode) => void

  // Automation ideas
  automationIdeas: AutomationIdea[]
  addAutomationIdea: (idea: AutomationIdea) => void
  setAutomationIdeas: (ideas: AutomationIdea[]) => void
  clearAutomationIdeas: () => void
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  currentView: 'audit',
  automationIdeas: [],

  // Actions
  setCurrentView: (view) => set({ currentView: view }),
  addAutomationIdea: (idea) =>
    set((state) => ({
      automationIdeas: [...state.automationIdeas, idea],
    })),
  setAutomationIdeas: (ideas) => set({ automationIdeas: ideas }),
  clearAutomationIdeas: () => set({ automationIdeas: [] }),
}))
