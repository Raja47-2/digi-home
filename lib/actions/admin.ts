"use server"
import { prisma } from "@/lib/db"
import { auth } from "@/lib/auth"
import { revalidatePath } from "next/cache"

async function checkAuth() {
  const session = await auth()
  if (!session?.user) {
    throw new Error("Unauthorized")
  }
  return session
}

// ─── ROOMS ────────────────────────────
export async function createRoom(data: {
  name: string; slug: string; description: string; price: number;
  capacity: number; facilities: string[]; imageUrl?: string;
}) {
  await checkAuth()
  const room = await prisma.room.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      price: data.price,
      capacity: data.capacity,
      facilities: data.facilities,
      status: 'ACTIVE',
      images: data.imageUrl ? {
        create: [{ url: data.imageUrl, isPrimary: true, alt: data.name }]
      } : undefined
    }
  })
  revalidatePath('/admin/rooms')
  revalidatePath('/rooms')
  return { success: true, id: room.id }
}

export async function updateRoom(id: string, data: {
  name?: string; slug?: string; description?: string; price?: number;
  capacity?: number; facilities?: string[]; imageUrl?: string;
}) {
  await checkAuth()
  const { imageUrl, ...roomData } = data
  await prisma.room.update({ where: { id }, data: roomData })
  if (imageUrl) {
    await prisma.roomImage.create({ data: { roomId: id, url: imageUrl, isPrimary: false, alt: data.name || '' } })
  }
  revalidatePath('/admin/rooms')
  revalidatePath('/rooms')
  return { success: true }
}

export async function deleteRoom(id: string) {
  await checkAuth()
  await prisma.room.delete({ where: { id } })
  revalidatePath('/admin/rooms')
  revalidatePath('/rooms')
  return { success: true }
}

export async function toggleRoomStatus(id: string, status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE') {
  await checkAuth()
  await prisma.room.update({ where: { id }, data: { status } })
  revalidatePath('/admin/rooms')
  revalidatePath('/rooms')
  return { success: true }
}

// ─── ROOM BOOKINGS ────────────────────
export async function updateBookingStatus(id: string, status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED') {
  await checkAuth()
  await prisma.roomBooking.update({ where: { id }, data: { status } })
  revalidatePath('/admin/bookings')
  return { success: true }
}

// ─── EVENT BOOKINGS ───────────────────
export async function updateEventBookingStatus(id: string, status: 'PENDING' | 'CONTACTED' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED') {
  await checkAuth()
  await prisma.eventBooking.update({ where: { id }, data: { status } })
  revalidatePath('/admin/events')
  return { success: true }
}

// ─── FOOD CATEGORIES ──────────────────
export async function createFoodCategory(data: { name: string; slug: string; displayOrder?: number }) {
  await checkAuth()
  await prisma.foodCategory.create({ data })
  revalidatePath('/admin/food')
  revalidatePath('/food')
  return { success: true }
}

export async function updateFoodCategory(id: string, data: { name?: string; slug?: string; displayOrder?: number }) {
  await checkAuth()
  await prisma.foodCategory.update({ where: { id }, data })
  revalidatePath('/admin/food')
  revalidatePath('/food')
  return { success: true }
}

export async function deleteFoodCategory(id: string) {
  await checkAuth()
  await prisma.foodCategory.delete({ where: { id } })
  revalidatePath('/admin/food')
  revalidatePath('/food')
  return { success: true }
}

// ─── FOOD ITEMS ───────────────────────
export async function createFoodItem(data: {
  name: string; description?: string; price: number; categoryId: string;
  isVeg?: boolean; isAvailable?: boolean; image?: string;
}) {
  await checkAuth()
  await prisma.foodItem.create({ data: { ...data, isVeg: data.isVeg ?? true, isAvailable: data.isAvailable ?? true } })
  revalidatePath('/admin/food')
  revalidatePath('/food')
  return { success: true }
}

export async function updateFoodItem(id: string, data: {
  name?: string; description?: string; price?: number; categoryId?: string;
  isVeg?: boolean; isAvailable?: boolean; image?: string;
}) {
  await checkAuth()
  await prisma.foodItem.update({ where: { id }, data })
  revalidatePath('/admin/food')
  revalidatePath('/food')
  return { success: true }
}

export async function deleteFoodItem(id: string) {
  await checkAuth()
  await prisma.foodItem.delete({ where: { id } })
  revalidatePath('/admin/food')
  revalidatePath('/food')
  return { success: true }
}

export async function toggleFoodAvailability(id: string, isAvailable: boolean) {
  await checkAuth()
  await prisma.foodItem.update({ where: { id }, data: { isAvailable } })
  revalidatePath('/admin/food')
  revalidatePath('/food')
  return { success: true }
}

// ─── GALLERY ──────────────────────────
export async function createGalleryImage(data: { url: string; alt?: string; category?: string }) {
  await checkAuth()
  await prisma.galleryImage.create({ data: { url: data.url, alt: data.alt || '', category: data.category || 'general' } })
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

export async function deleteGalleryImage(id: string) {
  await checkAuth()
  await prisma.galleryImage.delete({ where: { id } })
  revalidatePath('/admin/gallery')
  revalidatePath('/gallery')
  return { success: true }
}

// ─── SITE SETTINGS ────────────────────
export async function getSiteSettings() {
  await checkAuth()
  return await prisma.siteSetting.findMany()
}

export async function updateSiteSetting(key: string, value: string) {
  await checkAuth()
  await prisma.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } })
  revalidatePath('/admin/settings')
  revalidatePath('/')
  return { success: true }
}

// ─── EXTERNAL BOOKING LINKS ──────────
export async function createExternalLink(data: { platform: string; url: string; isActive?: boolean; displayOrder?: number }) {
  await checkAuth()
  await prisma.externalBookingLink.create({ data: { ...data, isActive: data.isActive ?? false } })
  revalidatePath('/admin/external-links')
  revalidatePath('/')
  return { success: true }
}

export async function updateExternalLink(id: string, data: { platform?: string; url?: string; isActive?: boolean; displayOrder?: number }) {
  await checkAuth()
  await prisma.externalBookingLink.update({ where: { id }, data })
  revalidatePath('/admin/external-links')
  revalidatePath('/')
  return { success: true }
}

export async function deleteExternalLink(id: string) {
  await checkAuth()
  await prisma.externalBookingLink.delete({ where: { id } })
  revalidatePath('/admin/external-links')
  revalidatePath('/')
  return { success: true }
}

export async function toggleExternalLink(id: string, isActive: boolean) {
  await checkAuth()
  await prisma.externalBookingLink.update({ where: { id }, data: { isActive } })
  revalidatePath('/admin/external-links')
  revalidatePath('/')
  return { success: true }
}
