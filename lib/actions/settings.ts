"use server"
import { prisma } from "@/lib/db"

export async function getPublicSettings(): Promise<Record<string, string>> {
  const settings = await prisma.siteSetting.findMany()
  const result: Record<string, string> = {}
  for (const setting of settings) {
    result[setting.key] = setting.value
  }
  return result
}

export async function getPublicExternalLinks() {
  return await prisma.externalBookingLink.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: 'asc' }
  })
}
