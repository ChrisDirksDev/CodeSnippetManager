"use client"

import { motion } from "framer-motion"
import { FileCode, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CopyButton } from "./CopyButton"
import { useSnippetStore } from "@/stores/snippet-store"
import { useUIStore } from "@/stores/ui-store"
import { format, parseISO } from "date-fns"

interface SnippetCardProps {
  snippet: {
    id: string
    title: string
    code: string
    language: string
    tags: string[]
    createdAt: Date
    updatedAt: Date
    folder: { id: string; name: string } | null
  }
}

export function SnippetCard({ snippet }: SnippetCardProps) {
  const { setSelectedSnippet } = useSnippetStore()
  const { setEditorOpen } = useUIStore()

  const handleClick = () => {
    setSelectedSnippet(snippet as any)
    setEditorOpen(true)
  }

  const preview = snippet.code.slice(0, 100) + (snippet.code.length > 100 ? "..." : "")

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      className="group relative rounded-lg border bg-card p-4 cursor-pointer transition-shadow hover:shadow-md"
      onClick={handleClick}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <FileCode className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <h3 className="font-semibold truncate">{snippet.title}</h3>
        </div>
        <CopyButton
          text={snippet.code}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </div>

      <p className="text-sm text-muted-foreground mb-3 font-mono line-clamp-2">
        {preview}
      </p>

      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          <Badge variant="outline" className="text-xs">
            {snippet.language}
          </Badge>
          {snippet.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {snippet.tags.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{snippet.tags.length - 3}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {format(
            snippet.updatedAt instanceof Date
              ? snippet.updatedAt
              : parseISO(snippet.updatedAt.toString()),
            "MMM d"
          )}
        </div>
      </div>
    </motion.div>
  )
}

