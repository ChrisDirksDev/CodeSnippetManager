"use client"

import Fuse from "fuse.js"
import type { Snippet } from "@prisma/client"

type SnippetWithFolder = Snippet & {
  folder: { id: string; name: string } | null
}

export function searchSnippetsClient(
  snippets: SnippetWithFolder[],
  query: string,
  tags?: string[],
  language?: string | null
): SnippetWithFolder[] {
  // Filter by language first if provided
  let filtered = snippets
  if (language) {
    filtered = filtered.filter((s) => s.language === language)
  }

  // Filter by tags if provided
  if (tags && tags.length > 0) {
    filtered = filtered.filter((s) =>
      tags.some((tag) => s.tags.includes(tag))
    )
  }

  // If no query, return filtered results
  if (!query || query.trim() === "") {
    return filtered
  }

  // Use Fuse.js for fuzzy search
  const fuse = new Fuse(filtered, {
    keys: [
      { name: "title", weight: 0.4 },
      { name: "code", weight: 0.3 },
      { name: "tags", weight: 0.3 },
    ],
    threshold: 0.4,
    includeScore: true,
  })

  const results = fuse.search(query)
  return results.map((result) => result.item)
}

