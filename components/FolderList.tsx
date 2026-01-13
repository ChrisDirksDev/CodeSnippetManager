"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FolderItem } from "./FolderItem"
import { useFolderStore } from "@/stores/folder-store"
import { useState } from "react"
import { createFolder } from "@/app/actions/folders"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function FolderList() {
  const { folders, setFolders, addFolder, setSelectedFolderId } = useFolderStore()
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newFolderName, setNewFolderName] = useState("")

  const handleCreateFolder = async () => {
    if (newFolderName.trim()) {
      const folder = await createFolder({ name: newFolderName.trim() })
      addFolder(folder)
      setIsCreateDialogOpen(false)
      setNewFolderName("")
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-3">
        <h2 className="text-sm font-semibold text-muted-foreground">FOLDERS</h2>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={() => setIsCreateDialogOpen(true)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div
        className="rounded-lg px-3 py-2 cursor-pointer hover:bg-accent transition-colors"
        onClick={() => setSelectedFolderId(null)}
      >
        <span className="text-sm">All Snippets</span>
      </div>
      {folders.map((folder) => (
        <FolderItem key={folder.id} folder={folder} />
      ))}

      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Folder</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="folder-name">Folder Name</Label>
              <Input
                id="folder-name"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleCreateFolder()
                }}
                autoFocus
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateFolder}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

