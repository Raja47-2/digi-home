import { Metadata } from "next"
import { prisma } from "@/lib/db"

export const metadata: Metadata = {
  title: "Gallery | DigB HOME Brajarajnagar",
  description: "Explore photos of DigB HOME lodging, rooms, reception area, event hall, Jagannath temple, and Food Junction.",
}

const fallbackImages = [
  { url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM (2).jpeg", alt: "DigB Home Building Exterior at Night", category: "exterior" },
  { url: "/images/WhatsApp Image 2026-08-28 at 3.25.54 PM (1).jpeg", alt: "DigB Home Reception Area & Front Desk", category: "interior" },
  { url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM.jpeg", alt: "Deluxe AC Room Interior", category: "rooms" },
  { url: "/images/WhatsApp Image 2026-08-28 at 3.25.53 PM (1).jpeg", alt: "Spacious Family Room", category: "rooms" },
  { url: "/images/WhatsApp Image 2026-08-28 at 3.25.54 PM.jpeg", alt: "Spacious Banquet & Event Celebration Hall", category: "events" },
  { url: "/images/WhatsApp Image 2026-08-28 at 3.25.55 PM.jpeg", alt: "Lord Jagannath Temple at DigB Home", category: "interior" },
  { url: "/images/WhatsApp Image 2026-08-28 at 3.25.51 PM.jpeg", alt: "DigB Food Junction Menu Board", category: "food" },
]

export default async function GalleryPage() {
  let galleryImages: any[] = []

  try {
    const dbImages = await prisma.galleryImage.findMany({
      orderBy: { displayOrder: 'asc' }
    })
    if (dbImages.length > 0) {
      galleryImages = dbImages
    }
  } catch (error) {
    console.error("Error loading gallery from DB:", error)
  }

  if (galleryImages.length === 0) {
    galleryImages = fallbackImages
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Our Photo Gallery</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Take a visual tour of DigB HOME facilities, rooms, event hall, and reception area in Brajarajnagar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryImages.map((img, i) => (
          <div key={i} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-muted border shadow-sm cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url("${encodeURI(img.url)}")` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
              <div className="text-white space-y-1">
                <span className="text-xs uppercase tracking-wider font-bold text-red-400 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                  {img.category || "General"}
                </span>
                <p className="font-semibold text-base leading-snug">{img.alt}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
