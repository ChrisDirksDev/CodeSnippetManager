import { create } from "zustand"
import type { Snippet } from "@prisma/client"

type SnippetWithFolder = Snippet & {
  folder: { id: string; name: string } | null
}

interface SnippetStore {
  snippets: SnippetWithFolder[]
  selectedSnippet: SnippetWithFolder | null
  setSnippets: (snippets: SnippetWithFolder[]) => void
  addSnippet: (snippet: SnippetWithFolder) => void
  updateSnippet: (id: string, snippet: Partial<SnippetWithFolder>) => void
  deleteSnippet: (id: string) => void
  setSelectedSnippet: (snippet: SnippetWithFolder | null) => void
  clearSelectedSnippet: () => void
}

export const useSnippetStore = create<SnippetStore>((set) => ({
  snippets: [],
  selectedSnippet: null,
  setSnippets: (snippets) => set({ snippets }),
  addSnippet: (snippet) =>
    set((state) => ({ snippets: [snippet, ...state.snippets] })),
  updateSnippet: (id, updates) =>
    set((state) => ({
      snippets: state.snippets.map((s) =>
        s.id === id ? { ...s, ...updates } : s
      ),
      selectedSnippet:
        state.selectedSnippet?.id === id
          ? { ...state.selectedSnippet, ...updates }
          : state.selectedSnippet,
    })),
  deleteSnippet: (id) =>
    set((state) => ({
      snippets: state.snippets.filter((s) => s.id !== id),
      selectedSnippet:
        state.selectedSnippet?.id === id ? null : state.selectedSnippet,
    })),
  setSelectedSnippet: (snippet) => set({ selectedSnippet: snippet }),
  clearSelectedSnippet: () => set({ selectedSnippet: null }),
}))

