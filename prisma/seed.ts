import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

// Image paths matching your exact files in public/images/
const IMAGES = {
  buildingExterior: '/images/WhatsApp Image 2026-08-28 at 3.25.53 PM (2).jpeg',
  businessCard: '/images/WhatsApp Image 2026-08-28 at 3.25.52 PM.jpeg',
  roomDeluxe: '/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg',
  roomFamily: '/images/WhatsApp Image 2026-08-28 at 3.25.53 PM (1).jpeg',
  eventHall: '/images/WhatsApp Image 2026-08-28 at 3.25.54 PM.jpeg',
  reception: '/images/WhatsApp Image 2026-08-28 at 3.25.54 PM (1).jpeg',
  temple: '/images/WhatsApp Image 2026-08-28 at 3.25.55 PM.jpeg',
  foodMenu: '/images/WhatsApp Image 2026-08-28 at 3.25.51 PM.jpeg',
}

async function main() {
  console.log('Seeding database with exact WhatsApp reference images...')

  // 1. Admin user
  const adminPassword = await bcrypt.hash('changeme123', 12)
  await prisma.user.upsert({
    where: { email: 'admin@digbhome.com' },
    update: {},
    create: {
      email: 'admin@digbhome.com',
      name: 'DigB Admin',
      hashedPassword: adminPassword,
      role: 'ADMIN',
    },
  })
  console.log('Admin user created')

  // 2. Food categories
  const thali = await prisma.foodCategory.upsert({ where: { slug: 'thali' }, update: {}, create: { name: 'Thali', slug: 'thali', displayOrder: 1 } })
  const curries = await prisma.foodCategory.upsert({ where: { slug: 'indian-curries' }, update: {}, create: { name: 'Indian Curries', slug: 'indian-curries', displayOrder: 2 } })
  const breads = await prisma.foodCategory.upsert({ where: { slug: 'breads' }, update: {}, create: { name: 'Breads', slug: 'breads', displayOrder: 3 } })
  const rice = await prisma.foodCategory.upsert({ where: { slug: 'rice-biryani' }, update: {}, create: { name: 'Rice & Biryani', slug: 'rice-biryani', displayOrder: 4 } })
  const salads = await prisma.foodCategory.upsert({ where: { slug: 'salads' }, update: {}, create: { name: 'Salads', slug: 'salads', displayOrder: 5 } })
  console.log('Food categories created')

  // 3. Food items
  const foodItems = [
    { name: 'Veg Thali', description: 'Complete vegetarian thali with rice, dal, sabzi, roti, salad and papad', price: 80, isVeg: true, categoryId: thali.id, displayOrder: 1 },
    { name: 'Extra Bowl', description: 'Extra serving of any curry or dal', price: 10, isVeg: true, categoryId: thali.id, displayOrder: 2 },
    { name: 'Paneer Curry', description: 'Soft paneer cubes cooked in rich gravy', price: 100, isVeg: true, categoryId: curries.id, displayOrder: 1 },
    { name: 'Mushroom Curry', description: 'Fresh mushrooms in a spicy masala gravy', price: 100, isVeg: true, categoryId: curries.id, displayOrder: 2 },
    { name: 'Mix Veg', description: 'Seasonal vegetables cooked with aromatic spices', price: 100, isVeg: true, categoryId: curries.id, displayOrder: 3 },
    { name: 'Dal Fry', description: 'Yellow lentils tempered with cumin and spices', price: 70, isVeg: true, categoryId: curries.id, displayOrder: 4 },
    { name: 'Mutton Curry', description: 'Tender mutton pieces slow-cooked in rich spicy gravy', price: 250, isVeg: false, categoryId: curries.id, displayOrder: 5 },
    { name: 'Chicken Curry', description: 'Juicy chicken cooked in traditional Indian spices', price: 150, isVeg: false, categoryId: curries.id, displayOrder: 6 },
    { name: 'Fish Curry', description: 'Fresh fish cooked in tangy mustard-based gravy', price: 100, isVeg: false, categoryId: curries.id, displayOrder: 7 },
    { name: 'Egg Curry', description: 'Boiled eggs in flavorful onion-tomato gravy', price: 80, isVeg: false, categoryId: curries.id, displayOrder: 8 },
    { name: 'Tandoor Roti', description: 'Whole wheat bread baked in tandoor oven', price: 20, isVeg: true, categoryId: breads.id, displayOrder: 1 },
    { name: 'Tawa Roti', description: 'Soft whole wheat flatbread cooked on tawa', price: 10, isVeg: true, categoryId: breads.id, displayOrder: 2 },
    { name: 'Veg Biriyani', description: 'Fragrant basmati rice with mixed vegetables and spices', price: 100, isVeg: true, categoryId: rice.id, displayOrder: 1 },
    { name: 'Chicken Biriyani', description: 'Aromatic basmati rice layered with spiced chicken', price: 150, isVeg: false, categoryId: rice.id, displayOrder: 2 },
    { name: 'Mutton Biriyani', description: 'Premium basmati rice with tender spiced mutton', price: 200, isVeg: false, categoryId: rice.id, displayOrder: 3 },
    { name: 'Green Salad', description: 'Fresh cucumber, tomato, onion and green chili', price: 50, isVeg: true, categoryId: salads.id, displayOrder: 1 },
    { name: 'Onion Salad', description: 'Sliced onion rings with lemon and green chili', price: 30, isVeg: true, categoryId: salads.id, displayOrder: 2 },
  ]

  for (const item of foodItems) {
    const existing = await prisma.foodItem.findFirst({ where: { name: item.name } })
    if (!existing) {
      await prisma.foodItem.create({ data: { ...item, image: IMAGES.foodMenu, isAvailable: true } })
    }
  }
  console.log('Food items created')

  // 4. Rooms
  const rooms = [
    {
      name: 'Standard Room',
      slug: 'standard-room',
      description: 'A comfortable and affordable room perfect for solo travellers or couples. Equipped with essential amenities for a pleasant stay at DigB Home.',
      price: 999,
      capacity: 2,
      facilities: ['AC', 'TV', 'WiFi', 'Attached Bathroom', 'Ceiling Fan', 'Hot Water'],
      image: IMAGES.roomDeluxe
    },
    {
      name: 'Deluxe Room',
      slug: 'deluxe-room',
      description: 'A spacious and well-furnished room with premium amenities. Features a comfortable double bed, seating area, and modern facilities for a relaxing stay.',
      price: 1499,
      capacity: 2,
      facilities: ['AC', 'TV', 'WiFi', 'Attached Bathroom', 'Seating Area', 'Room Service', 'Ceiling Fan', 'Hot Water'],
      image: IMAGES.roomDeluxe
    },
    {
      name: 'Family Room',
      slug: 'family-room',
      description: 'A large room designed for families with two double beds, ample space, and all modern amenities. Perfect for families visiting Brajarajnagar.',
      price: 1999,
      capacity: 4,
      facilities: ['AC', 'TV', 'WiFi', 'Two Double Beds', 'Attached Bathroom', 'Seating Area', 'Ceiling Fan', 'Hot Water'],
      image: IMAGES.roomFamily
    },
    {
      name: 'Premium Suite',
      slug: 'premium-suite',
      description: 'Our finest accommodation featuring a king-size bed, separate living area, and premium furnishings. The ideal choice for guests seeking luxury and comfort.',
      price: 2499,
      capacity: 4,
      facilities: ['AC', 'TV', 'WiFi', 'King Bed', 'Living Area', 'Mini Fridge', 'Premium Toiletries', 'Room Service', 'Hot Water'],
      image: IMAGES.roomDeluxe
    },
  ]

  // Clear existing rooms & images if re-seeding
  await prisma.roomImage.deleteMany({})
  await prisma.room.deleteMany({})

  for (const room of rooms) {
    const { image, facilities, ...roomData } = room
    await prisma.room.create({
      data: {
        ...roomData,
        facilities: JSON.stringify(facilities),
        status: 'ACTIVE',
        images: {
          create: [{ url: image, isPrimary: true, alt: room.name }]
        }
      }
    })
  }
  console.log('Rooms created')

  // 5. Site settings
  const settings: Record<string, string> = {
    businessName: 'DigB HOME',
    tagline: 'Lodging & Boarding',
    phone1: '9861849031',
    phone2: '8480180144',
    email: 'digb_mini@yahoo.in',
    address: 'Swati Complex, Gandhi Chowk, Brajarajnagar, Jharsuguda, Odisha, India',
    googleMapsUrl: 'https://maps.google.com/?q=DigB+Home+Brajarajnagar+Jharsuguda',
    aboutText: 'Welcome to DigB Home — your trusted destination for comfortable lodging and boarding in the heart of Brajarajnagar, Jharsuguda. Located at the bustling Gandhi Chowk in Swati Complex, we offer well-furnished rooms, a spacious event hall, and our popular DigB Food Junction serving delicious home-style meals. Whether you are travelling for business, attending a family function, or simply passing through, DigB Home provides warm hospitality and excellent service at affordable prices.',
    foodOrderingMessage: 'Call us to place your food order. Home delivery available!',
    bookingConfirmationMessage: 'Thank you for choosing DigB Home. Our team will contact you on your provided phone number to confirm availability and complete the booking.',
  }

  for (const [key, value] of Object.entries(settings)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value }
    })
  }
  console.log('Site settings created')

  // 6. Gallery images
  await prisma.galleryImage.deleteMany({})
  const galleries = [
    { url: IMAGES.buildingExterior, alt: 'DigB Home Building Exterior at Night', category: 'exterior', displayOrder: 1 },
    { url: IMAGES.reception, alt: 'DigB Home Reception Area & Front Desk', category: 'interior', displayOrder: 2 },
    { url: IMAGES.roomDeluxe, alt: 'Deluxe AC Room with Modern Furnishings', category: 'rooms', displayOrder: 3 },
    { url: IMAGES.roomFamily, alt: 'Family Room with Two Double Beds', category: 'rooms', displayOrder: 4 },
    { url: IMAGES.eventHall, alt: 'Spacious Banquet & Event Celebration Hall', category: 'events', displayOrder: 5 },
    { url: IMAGES.temple, alt: 'Lord Jagannath Temple at DigB Home', category: 'interior', displayOrder: 6 },
    { url: IMAGES.foodMenu, alt: 'DigB Food Junction Menu Board', category: 'food', displayOrder: 7 },
  ]

  for (const item of galleries) {
    await prisma.galleryImage.create({ data: item })
  }
  console.log('Gallery images created')

  // 7. External booking links
  const links = [
    { platform: 'Booking.com', url: 'https://booking.com', isActive: false, displayOrder: 1 },
    { platform: 'MakeMyTrip', url: 'https://makemytrip.com', isActive: false, displayOrder: 2 },
    { platform: 'Goibibo', url: 'https://goibibo.com', isActive: false, displayOrder: 3 },
    { platform: 'Agoda', url: 'https://agoda.com', isActive: false, displayOrder: 4 },
  ]

  for (const link of links) {
    const existing = await prisma.externalBookingLink.findFirst({ where: { platform: link.platform } })
    if (!existing) {
      await prisma.externalBookingLink.create({ data: link })
    }
  }
  console.log('External booking links created')

  console.log('Seed completed successfully!')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
