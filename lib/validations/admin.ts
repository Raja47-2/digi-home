import { z } from "zod"

export const roomSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional(),
  price: z.coerce.number().min(0),
  capacity: z.coerce.number().min(1),
  facilities: z.array(z.string()),
  status: z.enum(["AVAILABLE", "MAINTENANCE", "UNAVAILABLE"])
})

export const foodItemSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.coerce.number().min(0),
  categoryId: z.string().min(1),
  isVeg: z.boolean(),
  isAvailable: z.boolean()
})

export const foodCategorySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  displayOrder: z.coerce.number().default(0)
})

export const siteSettingSchema = z.object({
  key: z.string().min(1),
  value: z.string()
})

export const externalLinkSchema = z.object({
  platform: z.string().min(1),
  url: z.string().url(),
  isActive: z.boolean(),
  displayOrder: z.coerce.number().default(0)
})
