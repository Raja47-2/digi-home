import { notFound } from "next"
import Link from "next/link"
import { Check, Users, ArrowLeft, ShieldCheck, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { prisma } from "@/lib/db"

export default async function RoomDetailPage({ params }: { params: { slug: string } }) {
  let room: any = null

  try {
    const dbRoom = await prisma.room.findUnique({
      where: { slug: params.slug },
      include: { images: true }
    })
    if (dbRoom) {
      room = {
        ...dbRoom,
        facilities: Array.isArray(dbRoom.facilities)
          ? (dbRoom.facilities as string[])
          : (() => { try { return JSON.parse((dbRoom.facilities as string) || "[]") } catch(e) { return [] } })()
      }
    }
  } catch (e) {
    console.error("Error fetching room:", e)
  }

  // Fallback data if DB query yields nothing
  if (!room) {
    const fallbackMap: Record<string, any> = {
      "standard-room": {
        id: "1",
        slug: "standard-room",
        name: "Standard Room",
        description: "A comfortable and affordable room perfect for solo travellers or couples. Equipped with essential amenities for a pleasant stay at DigB Home.",
        price: 999,
        capacity: 2,
        images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg" }],
        facilities: ["AC", "TV", "WiFi", "Attached Bathroom", "Ceiling Fan", "Hot Water"]
      },
      "deluxe-room": {
        id: "2",
        slug: "deluxe-room",
        name: "Deluxe Room",
        description: "A spacious and well-furnished room with premium amenities. Features a comfortable double bed, seating area, and modern facilities for a relaxing stay.",
        price: 1499,
        capacity: 2,
        images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg" }],
        facilities: ["AC", "TV", "WiFi", "Attached Bathroom", "Seating Area", "Room Service", "Ceiling Fan", "Hot Water"]
      },
      "family-room": {
        id: "3",
        slug: "family-room",
        name: "Family Room",
        description: "A large room designed for families with two double beds, ample space, and all modern amenities. Perfect for families visiting Brajarajnagar.",
        price: 1999,
        capacity: 4,
        images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM (1).jpeg" }],
        facilities: ["AC", "TV", "WiFi", "Two Double Beds", "Attached Bathroom", "Seating Area", "Ceiling Fan", "Hot Water"]
      },
      "premium-suite": {
        id: "4",
        slug: "premium-suite",
        name: "Premium Suite",
        description: "Our finest accommodation featuring a king-size bed, separate living area, and premium furnishings. The ideal choice for guests seeking luxury and comfort.",
        price: 2499,
        capacity: 4,
        images: [{ url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg" }],
        facilities: ["AC", "TV", "WiFi", "King Bed", "Living Area", "Mini Fridge", "Premium Toiletries", "Room Service", "Hot Water"]
      }
    }
    room = fallbackMap[params.slug]
  }

  if (!room) {
    notFound()
  }

  const primaryImage = room.images && room.images.length > 0 ? room.images[0].url : "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg"

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/rooms" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Rooms
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted border shadow-sm">
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${encodeURI(primaryImage)})` }}
            />
          </div>
          {room.images && room.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {room.images.map((img: any, i: number) => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-muted border">
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${encodeURI(img.url)})` }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-8">
          <div>
            <Badge className="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border-none mb-3">
              DigB Home Accommodation
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight mb-3">{room.name}</h1>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-red-600">₹{room.price}</span>
              <span className="text-muted-foreground font-medium">/ night</span>
            </div>
          </div>

          <div className="flex items-center gap-6 p-4 bg-muted/50 rounded-xl border text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-red-600" />
              <span>Max Capacity: <strong className="font-semibold">{room.capacity} Guests</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-600" />
              <span>Check-in: <strong className="font-semibold">12:00 PM</strong></span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Description</h3>
            <p className="text-muted-foreground leading-relaxed">{room.description}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Room Facilities & Amenities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {room.facilities.map((facility: string, i: number) => (
                <div key={i} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-card border text-sm font-medium">
                  <div className="rounded-full bg-green-100 p-1 text-green-600 dark:bg-green-950 dark:text-green-400">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t space-y-3">
            <Button size="lg" className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-lg px-12 h-14" asChild>
              <Link href={`/rooms/${room.slug}/book`}>Book This Room Now</Link>
            </Button>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>No payment required online. Our staff will call you to confirm your booking.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
