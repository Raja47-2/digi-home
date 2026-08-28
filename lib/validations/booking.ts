import { z } from "zod"

export const roomBookingSchema = z.object({
  guestName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^[0-9]{10}$/, "Must be a valid 10-digit phone number"),
  email: z.string().email("Invalid email format").optional().or(z.literal('')),
  checkIn: z.coerce.date().refine(date => date >= new Date(new Date().setHours(0,0,0,0)), "Check-in date cannot be in the past"),
  checkOut: z.coerce.date(),
  numberOfGuests: z.coerce.number().min(1).max(20),
  roomId: z.string().min(1, "Room is required"),
  specialRequest: z.string().optional()
}).refine(data => data.checkOut > data.checkIn, {
  message: "Check-out must be after check-in",
  path: ["checkOut"]
})

export const eventBookingSchema = z.object({
  guestName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^[0-9]{10}$/, "Must be a valid 10-digit phone number"),
  email: z.string().email("Invalid email format").optional().or(z.literal('')),
  eventType: z.string().min(1, "Event type is required"),
  eventDate: z.coerce.date().refine(date => date >= new Date(new Date().setHours(0,0,0,0)), "Event date cannot be in the past"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  numberOfGuests: z.coerce.number().min(1),
  hallPreference: z.string().optional(),
  cateringRequirement: z.string().optional(),
  message: z.string().optional()
})
