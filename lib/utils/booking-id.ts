import { prisma } from "@/lib/db"

export async function generateRoomBookingId(): Promise<string> {
  const lastBooking = await prisma.roomBooking.findFirst({
    orderBy: { createdAt: 'desc' },
  })
  let nextId = 1
  if (lastBooking && lastBooking.bookingId) {
    const match = lastBooking.bookingId.match(/DH-R-(\d+)/)
    if (match) {
      nextId = parseInt(match[1], 10) + 1
    }
  }
  return `DH-R-${nextId.toString().padStart(6, '0')}`
}

export async function generateEventBookingId(): Promise<string> {
  const lastBooking = await prisma.eventBooking.findFirst({
    orderBy: { createdAt: 'desc' },
  })
  let nextId = 1
  if (lastBooking && lastBooking.bookingId) {
    const match = lastBooking.bookingId.match(/DH-E-(\d+)/)
    if (match) {
      nextId = parseInt(match[1], 10) + 1
    }
  }
  return `DH-E-${nextId.toString().padStart(6, '0')}`
}
