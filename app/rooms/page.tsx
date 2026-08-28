import { Metadata } from "next"
import Link from "next/link"
import { Users, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { prisma } from "@/lib/db"

export const metadata: Metadata = {
  title: "Rooms & Accommodation | DigB HOME Brajarajnagar",
  description: "Browse and book comfortable, well-furnished rooms at DigB HOME in Brajarajnagar, Jharsuguda. Standard, Deluxe, Family rooms and Suites.",
}

const fallbackRooms = [
  {
    id: "1",
    slug: "standard-room",
    name: "Standard Room",
    description: "A comfortable and affordable room perfect for solo travellers or couples. Equipped with essential amenities for a pleasant stay.",
    price: 999,
    capacity: 2,
    images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg", isPrimary: true, alt: "Standard Room" }],
    facilities: ["AC", "TV", "WiFi", "Attached Bathroom", "Ceiling Fan"]
  },
  {
    id: "2",
    slug: "deluxe-room",
    name: "Deluxe Room",
    description: "A spacious and well-furnished room with premium amenities. Features a comfortable double bed, seating area, and modern facilities.",
    price: 1499,
    capacity: 2,
    images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg", isPrimary: true, alt: "Deluxe Room" }],
    facilities: ["AC", "TV", "WiFi", "Attached Bathroom", "Seating Area", "Room Service"]
  },
  {
    id: "3",
    slug: "family-room",
    name: "Family Room",
    description: "A large room designed for families with two double beds, ample space, and all modern amenities.",
    price: 1999,
    capacity: 4,
    images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM (1).jpeg", isPrimary: true, alt: "Family Room" }],
    facilities: ["AC", "TV", "WiFi", "Two Double Beds", "Attached Bathroom", "Seating Area"]
  },
  {
    id: "4",
    slug: "premium-suite",
    name: "Premium Suite",
    description: "Our finest accommodation featuring a king-size bed, separate living area, and premium furnishings.",
    price: 2499,
    capacity: 4,
    images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg", isPrimary: true, alt: "Premium Suite" }],
    facilities: ["AC", "TV", "WiFi", "King Bed", "Living Area", "Mini Fridge", "Premium Toiletries"]
  }
]

export default async function RoomsPage() {
  let dbRooms = []
  try {
    dbRooms = await prisma.room.findMany({
      where: { status: "ACTIVE" },
      include: { images: true },
      orderBy: { price: 'asc' }
    })
  } catch (error) {
    console.error("Database query failed in RoomsPage:", error)
  }

  const rooms = dbRooms.length > 0 ? dbRooms.map(r => ({
    ...r,
    facilities: Array.isArray(r.facilities) 
      ? (r.facilities as string[]) 
      : (() => { try { return JSON.parse((r.facilities as string) || "[]") } catch(e) { return [] } })()
  })) : fallbackRooms

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Rooms & Accommodation</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose from our selection of comfortable, clean, and well-appointed rooms at DigB Home, Brajarajnagar.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {rooms.map((room) => {
          const imageUrl = room.images && room.images.length > 0 ? room.images[0].url : "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg"
          return (
            <Card key={room.id} className="overflow-hidden flex flex-col group border shadow-sm hover:shadow-md transition-all">
              <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(${imageUrl})` }}
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full font-bold shadow-md">
                  ₹{room.price} <span className="text-xs font-normal opacity-90">/ night</span>
                </div>
              </div>
              <CardContent className="p-6 flex-1 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold tracking-tight">{room.name}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">{room.description}</p>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-red-600" />
                    <span>Capacity: {room.capacity} Guests</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {room.facilities.slice(0, 4).map((facility: string, i: number) => (
                    <Badge key={i} variant="secondary" className="text-xs font-normal">
                      <Check className="w-3 h-3 mr-1 text-green-600" />
                      {facility}
                    </Badge>
                  ))}
                  {room.facilities.length > 4 && (
                    <Badge variant="outline" className="text-xs">+{room.facilities.length - 4} more</Badge>
                  )}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 gap-3">
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/rooms/${room.slug}`}>View Details</Link>
                </Button>
                <Button className="w-full bg-red-600 hover:bg-red-700" asChild>
                  <Link href={`/rooms/${room.slug}/book`}>Book Now</Link>
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
