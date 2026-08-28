"use server"
import { prisma } from "@/lib/db"
import { roomBookingSchema, eventBookingSchema } from "@/lib/validations/booking"
import { generateRoomBookingId, generateEventBookingId } from "@/lib/utils/booking-id"

export async function createRoomBooking(data: Record<string, any>) {
  try {
    const parsed = roomBookingSchema.parse(data)

    const isAvailable = await checkRoomAvailability(parsed.roomId, parsed.checkIn, parsed.checkOut)
    if (!isAvailable) {
      return { success: false, error: "Room is not available for the selected dates. Please choose different dates." }
    }

    const bookingId = await generateRoomBookingId()
    
    await prisma.roomBooking.create({
      data: {
        bookingId,
        roomId: parsed.roomId,
        guestName: parsed.guestName,
        phone: parsed.phone,
        email: parsed.email || null,
        checkIn: parsed.checkIn,
        checkOut: parsed.checkOut,
        numberOfGuests: parsed.numberOfGuests,
        specialRequest: parsed.specialRequest || null,
        status: "PENDING"
      }
    })

    return { success: true, bookingId }
  } catch (error: any) {
    console.error('Room booking error:', error)
    if (error.issues) {
      return { success: false, error: error.issues.map((i: any) => i.message).join(', ') }
    }
    return { success: false, error: "Failed to create booking. Please try again." }
  }
}

export async function createEventBooking(data: Record<string, any>) {
  try {
    const parsed = eventBookingSchema.parse(data)
    const bookingId = await generateEventBookingId()
    
    await prisma.eventBooking.create({
      data: {
        bookingId,
        guestName: parsed.guestName,
        phone: parsed.phone,
        email: parsed.email || null,
        eventType: parsed.eventType as any,
        eventDate: parsed.eventDate,
        startTime: parsed.startTime,
        endTime: parsed.endTime,
        numberOfGuests: parsed.numberOfGuests,
        hallPreference: parsed.hallPreference || null,
        cateringRequirement: parsed.cateringRequirement || null,
        message: parsed.message || null,
        status: "PENDING"
      }
    })

    return { success: true, bookingId }
  } catch (error: any) {
    console.error('Event booking error:', error)
    if (error.issues) {
      return { success: false, error: error.issues.map((i: any) => i.message).join(', ') }
    }
    return { success: false, error: "Failed to create event booking. Please try again." }
  }
}

export async function getAvailableRooms(checkIn: Date, checkOut: Date) {
  const allRooms = await prisma.room.findMany({
    where: { status: "ACTIVE" },
    include: { images: true }
  })
  
  const unavailableRooms = await prisma.roomBooking.findMany({
    where: {
      status: { in: ["PENDING", "CONFIRMED"] },
      checkIn: { lt: checkOut },
      checkOut: { gt: checkIn }
    },
    select: { roomId: true }
  })
  
  const unavailableRoomIds = new Set(unavailableRooms.map(b => b.roomId))
  return allRooms.filter(room => !unavailableRoomIds.has(room.id))
}

export async function checkRoomAvailability(roomId: string, checkIn: Date, checkOut: Date) {
  const overlapping = await prisma.roomBooking.findFirst({
    where: {
      roomId,
      status: { in: ["PENDING", "CONFIRMED"] },
      checkIn: { lt: checkOut },
      checkOut: { gt: checkIn }
    }
  })
  return !overlapping
}
