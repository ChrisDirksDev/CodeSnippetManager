"use client"

import { SnippetCard } from "./SnippetCard"
import { AnimatePresence } from "framer-motion"

interface SnippetListProps {
  snippets: any[]
}

export function SnippetList({ snippets }: SnippetListProps) {

  if (snippets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <p className="text-muted-foreground mb-2">No snippets found</p>
        <p className="text-sm text-muted-foreground">
          Create your first snippet to get started
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <AnimatePresence mode="popLayout">
        {snippets.map((snippet) => (
          <SnippetCard key={snippet.id} snippet={snippet as any} />
        ))}
      </AnimatePresence>
    </div>
  )
}

