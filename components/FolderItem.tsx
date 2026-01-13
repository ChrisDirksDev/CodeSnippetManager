"use client"

import { Folder, MoreVertical, Edit2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useFolderStore } from "@/stores/folder-store"
import { useState } from "react"
import { deleteFolder } from "@/app/actions/folders"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { updateFolder } from "@/app/actions/folders"

interface FolderItemProps {
  folder: {
    id: string
    name: string
    _count: { snippets: number }
  }
}

export function FolderItem({ folder }: FolderItemProps) {
  const { selectedFolderId, setSelectedFolderId, deleteFolder: removeFolder, updateFolder: updateFolderStore } = useFolderStore()
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editName, setEditName] = useState(folder.name)
  const isSelected = selectedFolderId === folder.id

  const handleDelete = async () => {
    if (confirm(`Delete folder "${folder.name}"? This will move all snippets to the root.`)) {
      await deleteFolder(folder.id)
      removeFolder(folder.id)
    }
  }

  const handleEdit = async () => {
    if (editName.trim() && editName !== folder.name) {
      const updated = await updateFolder(folder.id, { name: editName.trim() })
      updateFolderStore(folder.id, updated)
      setIsEditDialogOpen(false)
    }
  }

  return (
    <>
      <div
        className={`group flex items-center justify-between rounded-lg px-3 py-2 cursor-pointer transition-colors ${
          isSelected
            ? "bg-primary text-primary-foreground"
            : "hover:bg-accent"
        }`}
        onClick={() => setSelectedFolderId(isSelected ? null : folder.id)}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Folder className="h-4 w-4 flex-shrink-0" />
          <span className="truncate">{folder.name}</span>
          <span className="text-xs opacity-70">({folder._count.snippets})</span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 opacity-0 group-hover:opacity-100"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
              <Edit2 className="mr-2 h-4 w-4" />
              Rename
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleDelete} className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Folder</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="folder-name">Folder Name</Label>
              <Input
                id="folder-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleEdit()
                }}
                autoFocus
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEdit}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

