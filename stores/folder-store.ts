import { create } from "zustand"
import type { Folder } from "@prisma/client"

type FolderWithCount = Folder & {
  _count: { snippets: number }
}

interface FolderStore {
  folders: FolderWithCount[]
  selectedFolderId: string | null
  setFolders: (folders: FolderWithCount[]) => void
  addFolder: (folder: FolderWithCount) => void
  updateFolder: (id: string, folder: Partial<FolderWithCount>) => void
  deleteFolder: (id: string) => void
  setSelectedFolderId: (id: string | null) => void
}

export const useFolderStore = create<FolderStore>((set) => ({
  folders: [],
  selectedFolderId: null,
  setFolders: (folders) => set({ folders }),
  addFolder: (folder) =>
    set((state) => ({ folders: [folder, ...state.folders] })),
  updateFolder: (id, updates) =>
    set((state) => ({
      folders: state.folders.map((f) =>
        f.id === id ? { ...f, ...updates } : f
      ),
    })),
  deleteFolder: (id) =>
    set((state) => ({
      folders: state.folders.filter((f) => f.id !== id),
      selectedFolderId:
        state.selectedFolderId === id ? null : state.selectedFolderId,
    })),
  setSelectedFolderId: (id) => set({ selectedFolderId: id }),
}))

