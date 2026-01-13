"use server"

import { getAllSnippets } from "./snippets"
import Fuse from "fuse.js"
import type { Snippet } from "@prisma/client"

export type SearchOptions = {
  query?: string
  tags?: string[]
  language?: string
  folderId?: string | null
}

export async function searchSnippets(options: SearchOptions = {}) {
  const allSnippets = await getAllSnippets(options.folderId)

  // Filter by language first if provided
  let filtered = allSnippets
  if (options.language) {
    filtered = filtered.filter((s) => s.language === options.language)
  }

  // Filter by tags if provided
  if (options.tags && options.tags.length > 0) {
    filtered = filtered.filter((s) =>
      options.tags!.some((tag) => s.tags.includes(tag))
    )
  }

  // If no query, return filtered results
  if (!options.query || options.query.trim() === "") {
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

  const results = fuse.search(options.query)
  return results.map((result) => result.item) as typeof allSnippets
}

