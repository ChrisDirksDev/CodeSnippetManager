"use server"

import { prisma } from "@/lib/prisma"
import { requireAuth } from "@/lib/auth"
import { revalidatePath } from "next/cache"

export type SnippetInput = {
  title: string
  code: string
  language: string
  tags: string[]
  folderId?: string | null
}

export async function createSnippet(input: SnippetInput) {
  const user = await requireAuth()

  const snippet = await prisma.snippet.create({
    data: {
      title: input.title,
      code: input.code,
      language: input.language,
      tags: input.tags,
      userId: user.id,
      folderId: input.folderId || null,
    },
    include: {
      folder: true,
    },
  })

  revalidatePath("/dashboard")
  return snippet
}

export async function updateSnippet(id: string, input: Partial<SnippetInput>) {
  const user = await requireAuth()

  // Verify ownership
  const existing = await prisma.snippet.findFirst({
    where: { id, userId: user.id },
  })

  if (!existing) {
    throw new Error("Snippet not found")
  }

  const snippet = await prisma.snippet.update({
    where: { id },
    data: {
      ...(input.title !== undefined && { title: input.title }),
      ...(input.code !== undefined && { code: input.code }),
      ...(input.language !== undefined && { language: input.language }),
      ...(input.tags !== undefined && { tags: input.tags }),
      ...(input.folderId !== undefined && { folderId: input.folderId || null }),
    },
    include: {
      folder: true,
    },
  })

  revalidatePath("/dashboard")
  return snippet
}

export async function deleteSnippet(id: string) {
  const user = await requireAuth()

  // Verify ownership
  const existing = await prisma.snippet.findFirst({
    where: { id, userId: user.id },
  })

  if (!existing) {
    throw new Error("Snippet not found")
  }

  await prisma.snippet.delete({
    where: { id },
  })

  revalidatePath("/dashboard")
  return { success: true }
}

export async function getSnippetById(id: string) {
  const user = await requireAuth()

  const snippet = await prisma.snippet.findFirst({
    where: { id, userId: user.id },
    include: {
      folder: true,
    },
  })

  return snippet
}

export async function getAllSnippets(folderId?: string | null) {
  const user = await requireAuth()

  const snippets = await prisma.snippet.findMany({
    where: {
      userId: user.id,
      ...(folderId !== undefined && {
        folderId: folderId || null,
      }),
    },
    include: {
      folder: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  })

  return snippets
}

