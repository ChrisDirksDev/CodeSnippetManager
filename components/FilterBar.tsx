"use client"

import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useUIStore } from "@/stores/ui-store"
import { useSnippetStore } from "@/stores/snippet-store"
import { SUPPORTED_LANGUAGES } from "@/lib/constants"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function FilterBar() {
  const {
    selectedTags,
    selectedLanguage,
    setSelectedTags,
    setSelectedLanguage,
  } = useUIStore()
  const { snippets } = useSnippetStore()

  // Get all unique tags from snippets
  const allTags = Array.from(
    new Set(snippets.flatMap((s) => s.tags))
  ).sort()

  const clearFilters = () => {
    setSelectedTags([])
    setSelectedLanguage(null)
  }

  const hasActiveFilters = selectedTags.length > 0 || selectedLanguage !== null

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <Select
        value={selectedLanguage || "all"}
        onValueChange={(value) =>
          setSelectedLanguage(value === "all" ? null : value)
        }
      >
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="All Languages" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Languages</SelectItem>
          {SUPPORTED_LANGUAGES.map((lang) => (
            <SelectItem key={lang.value} value={lang.value}>
              {lang.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex items-center gap-2 flex-wrap">
        {allTags.map((tag) => {
          const isSelected = selectedTags.includes(tag)
          return (
            <Badge
              key={tag}
              variant={isSelected ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                if (isSelected) {
                  setSelectedTags(selectedTags.filter((t) => t !== tag))
                } else {
                  setSelectedTags([...selectedTags, tag])
                }
              }}
            >
              {tag}
            </Badge>
          )
        })}
      </div>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="h-7"
        >
          <X className="mr-1 h-3 w-3" />
          Clear
        </Button>
      )}
    </div>
  )
}

