"use server"

import { prisma } from "@/lib/prisma"
import { requireAuth } from "@/lib/auth"
import { revalidatePath } from "next/cache"

export type FolderInput = {
  name: string
}

export async function createFolder(input: FolderInput) {
  const user = await requireAuth()

  const folder = await prisma.folder.create({
    data: {
      name: input.name,
      userId: user.id,
    },
    include: {
      _count: {
        select: { snippets: true },
      },
    },
  })

  revalidatePath("/dashboard")
  return folder
}

export async function updateFolder(id: string, input: Partial<FolderInput>) {
  const user = await requireAuth()

  // Verify ownership
  const existing = await prisma.folder.findFirst({
    where: { id, userId: user.id },
  })

  if (!existing) {
    throw new Error("Folder not found")
  }

  const folder = await prisma.folder.update({
    where: { id },
    data: {
      ...(input.name !== undefined && { name: input.name }),
    },
    include: {
      _count: {
        select: { snippets: true },
      },
    },
  })

  revalidatePath("/dashboard")
  return folder
}

export async function deleteFolder(id: string) {
  const user = await requireAuth()

  // Verify ownership
  const existing = await prisma.folder.findFirst({
    where: { id, userId: user.id },
  })

  if (!existing) {
    throw new Error("Folder not found")
  }

  await prisma.folder.delete({
    where: { id },
  })

  revalidatePath("/dashboard")
  return { success: true }
}

export async function getFolders() {
  const user = await requireAuth()

  const folders = await prisma.folder.findMany({
    where: {
      userId: user.id,
    },
    include: {
      _count: {
        select: { snippets: true },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return folders
}

