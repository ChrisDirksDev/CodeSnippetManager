"use client"

import { useEffect, useMemo } from "react"
import { Plus, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sidebar } from "@/components/Sidebar"
import { SearchBar } from "@/components/SearchBar"
import { SnippetList } from "@/components/SnippetList"
import { SnippetEditor } from "@/components/SnippetEditor"
import { FilterBar } from "@/components/FilterBar"
import { useSnippetStore } from "@/stores/snippet-store"
import { useFolderStore } from "@/stores/folder-store"
import { useUIStore } from "@/stores/ui-store"
import { getAllSnippets } from "@/app/actions/snippets"
import { getFolders } from "@/app/actions/folders"
import { searchSnippetsClient } from "@/lib/search"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const {
    snippets,
    setSnippets,
    setSelectedSnippet,
    clearSelectedSnippet,
  } = useSnippetStore()
  const { folders, setFolders, selectedFolderId } = useFolderStore()
  const {
    searchQuery,
    selectedTags,
    selectedLanguage,
    setEditorOpen,
    setSidebarOpen,
  } = useUIStore()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
    }
  }, [status, router])

  useEffect(() => {
    if (status === "authenticated") {
      loadData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, selectedFolderId])

  const loadData = async () => {
    try {
      const [snippetsData, foldersData] = await Promise.all([
        getAllSnippets(selectedFolderId),
        getFolders(),
      ])
      setSnippets(snippetsData as any)
      setFolders(foldersData as any)
    } catch (error) {
      console.error("Failed to load data:", error)
    }
  }

  const filteredSnippets = useMemo(() => {
    return searchSnippetsClient(
      snippets,
      searchQuery,
      selectedTags.length > 0 ? selectedTags : undefined,
      selectedLanguage || undefined
    )
  }, [snippets, searchQuery, selectedTags, selectedLanguage])

  const handleNewSnippet = () => {
    clearSelectedSnippet()
    setEditorOpen(true)
  }

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (status === "unauthenticated") {
    return null
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-14 items-center gap-4 px-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <SearchBar />
            <div className="ml-auto flex items-center gap-2">
              <Button onClick={handleNewSnippet}>
                <Plus className="mr-2 h-4 w-4" />
                New Snippet
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                {selectedFolderId
                  ? folders.find((f) => f.id === selectedFolderId)?.name ||
                    "Snippets"
                  : "All Snippets"}
              </h2>
              <div className="text-sm text-muted-foreground">
                {filteredSnippets.length} {filteredSnippets.length === 1 ? "snippet" : "snippets"}
              </div>
            </div>

            <FilterBar />

            <SnippetList snippets={filteredSnippets} />
          </div>
        </main>
      </div>

      <SnippetEditor />
    </div>
  )
}

