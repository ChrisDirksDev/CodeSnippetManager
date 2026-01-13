import { create } from "zustand"

interface UIStore {
  sidebarOpen: boolean
  theme: "light" | "dark"
  searchQuery: string
  selectedTags: string[]
  selectedLanguage: string | null
  isEditorOpen: boolean
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  toggleTheme: () => void
  setTheme: (theme: "light" | "dark") => void
  setSearchQuery: (query: string) => void
  setSelectedTags: (tags: string[]) => void
  setSelectedLanguage: (language: string | null) => void
  setEditorOpen: (open: boolean) => void
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  theme: (typeof window !== "undefined" &&
    localStorage.getItem("theme") === "dark"
    ? "dark"
    : "light") as "light" | "dark",
  searchQuery: "",
  selectedTags: [],
  selectedLanguage: null,
  isEditorOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === "light" ? "dark" : "light"
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", newTheme)
      }
      return { theme: newTheme }
    }),
  setTheme: (theme) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", theme)
    }
    set({ theme })
  },
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedTags: (tags) => set({ selectedTags: tags }),
  setSelectedLanguage: (language) => set({ selectedLanguage: language }),
  setEditorOpen: (open) => set({ isEditorOpen: open }),
}))

