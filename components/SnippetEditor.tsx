"use client"

import { useState, useEffect } from "react"
import { Save, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EditorWrapper } from "./EditorWrapper"
import { TagInput } from "./TagInput"
import { LanguageSelector } from "./LanguageSelector"
import { useSnippetStore } from "@/stores/snippet-store"
import { useUIStore } from "@/stores/ui-store"
import { createSnippet, updateSnippet, deleteSnippet } from "@/app/actions/snippets"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useFolderStore } from "@/stores/folder-store"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function SnippetEditor() {
  const {
    selectedSnippet,
    addSnippet,
    updateSnippet: updateSnippetStore,
    deleteSnippet: deleteSnippetStore,
    clearSelectedSnippet,
  } = useSnippetStore()
  const { isEditorOpen, setEditorOpen } = useUIStore()
  const { folders, selectedFolderId } = useFolderStore()

  const [title, setTitle] = useState("")
  const [code, setCode] = useState("")
  const [language, setLanguage] = useState("javascript")
  const [tags, setTags] = useState<string[]>([])
  const [folderId, setFolderId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (selectedSnippet) {
      setTitle(selectedSnippet.title)
      setCode(selectedSnippet.code)
      setLanguage(selectedSnippet.language)
      setTags(selectedSnippet.tags)
      setFolderId(selectedSnippet.folderId || null)
    } else {
      setTitle("")
      setCode("")
      setLanguage("javascript")
      setTags([])
      setFolderId(selectedFolderId)
    }
  }, [selectedSnippet, selectedFolderId])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s" && isEditorOpen) {
        e.preventDefault()
        handleSave()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [title, code, language, tags, folderId, selectedSnippet, isEditorOpen])

  const handleSave = async () => {
    if (!title.trim()) return

    setIsSaving(true)
    try {
      if (selectedSnippet) {
        const updated = await updateSnippet(selectedSnippet.id, {
          title: title.trim(),
          code,
          language,
          tags,
          folderId,
        })
        updateSnippetStore(selectedSnippet.id, updated)
      } else {
        const newSnippet = await createSnippet({
          title: title.trim(),
          code,
          language,
          tags,
          folderId,
        })
        addSnippet(newSnippet)
        clearSelectedSnippet()
      }
      setEditorOpen(false)
    } catch (error) {
      console.error("Failed to save snippet:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedSnippet) return
    if (!confirm(`Delete snippet "${selectedSnippet.title}"?`)) return

    try {
      await deleteSnippet(selectedSnippet.id)
      deleteSnippetStore(selectedSnippet.id)
      clearSelectedSnippet()
      setEditorOpen(false)
    } catch (error) {
      console.error("Failed to delete snippet:", error)
    }
  }

  const handleClose = () => {
    setEditorOpen(false)
    if (!selectedSnippet) {
      clearSelectedSnippet()
    }
  }

  return (
    <Dialog open={isEditorOpen} onOpenChange={setEditorOpen}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {selectedSnippet ? "Edit Snippet" : "New Snippet"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="snippet-title">Title</Label>
            <Input
              id="snippet-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter snippet title"
              className="mt-1"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="snippet-language">Language</Label>
              <div className="mt-1">
                <LanguageSelector value={language} onValueChange={setLanguage} />
              </div>
            </div>

            <div>
              <Label htmlFor="snippet-folder">Folder</Label>
              <Select
                value={folderId || "none"}
                onValueChange={(value) => setFolderId(value === "none" ? null : value)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select folder" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Folder</SelectItem>
                  {folders.map((folder) => (
                    <SelectItem key={folder.id} value={folder.id}>
                      {folder.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Tags</Label>
            <div className="mt-1">
              <TagInput tags={tags} onChange={setTags} />
            </div>
          </div>

          <div>
            <Label>Code</Label>
            <div className="mt-1 border rounded-md overflow-hidden">
              <EditorWrapper
                value={code}
                language={language}
                onChange={(value) => setCode(value || "")}
                height="400px"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-2">
              {selectedSnippet && (
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isSaving}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleClose} disabled={isSaving}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={isSaving || !title.trim()}>
                <Save className="mr-2 h-4 w-4" />
                {isSaving ? "Saving..." : "Save (Ctrl+S)"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

