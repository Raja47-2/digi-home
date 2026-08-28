import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Bed, PartyPopper, UtensilsCrossed, Phone, Mail, ArrowRight, Users, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // Fetch data from database
  let rooms: any[] = []
  let foodItems: any[] = []
  let galleryImages: any[] = []
  let externalLinks: any[] = []

  try {
    rooms = await prisma.room.findMany({ 
      where: { status: 'ACTIVE' }, 
      include: { images: true }, 
      take: 4 
    })

    foodItems = await prisma.foodItem.findMany({ 
      where: { isAvailable: true }, 
      include: { category: true }, 
      take: 6 
    })

    galleryImages = await prisma.galleryImage.findMany({ 
      take: 6, 
      orderBy: { displayOrder: 'asc' } 
    })

    externalLinks = await prisma.externalBookingLink.findMany({ 
      where: { isActive: true }, 
      orderBy: { displayOrder: 'asc' } 
    })
  } catch (error) {
    console.error("Error fetching homepage data:", error)
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/building-exterior.jpeg" 
            alt="DigB HOME Exterior" 
            fill 
            className="object-cover" 
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            <span className="text-red-600 italic mr-3 font-serif">DigB</span> 
            <span className="text-white">HOME</span>
          </h1>
          <p className="text-2xl md:text-3xl text-white font-medium mb-6">Lodging & Boarding</p>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10">
            Stay comfortably. Celebrate beautifully. Dine deliciously.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white border-0">
              <Link href="/rooms">Book a Room</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/50 backdrop-blur-sm">
              <Link href="/events">Book an Event</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/50 backdrop-blur-sm">
              <Link href="/food">Order Food</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Experience the best in hospitality with our premium amenities and services.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: "Prime Location", desc: "Conveniently located at Swati Complex, Gandhi Chowk, Brajarajnagar." },
              { icon: Bed, title: "Comfortable Rooms", desc: "Well-furnished rooms designed for your ultimate comfort and relaxation." },
              { icon: PartyPopper, title: "Event Facilities", desc: "Spacious halls perfect for weddings, parties, and corporate events." },
              { icon: UtensilsCrossed, title: "Delicious Food", desc: "Home-style meals and delicacies available for dining and delivery." }
            ].map((feature, i) => (
              <Card key={i} className="bg-card border-border hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4 text-red-600">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ROOMS PREVIEW */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Rooms</h2>
              <p className="text-muted-foreground">Comfortable rooms for every need</p>
            </div>
            <Button asChild variant="ghost" className="hidden md:flex text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950">
              <Link href="/rooms">View All Rooms <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rooms.length > 0 ? (
              rooms.map((room) => {
                const imageUrl = (room.images as any[])?.[0]?.url || '/images/room-deluxe.jpeg';
                
                // Safely parse facilities whether array or JSON string
                let facilitiesList: string[] = ['AC', 'TV', 'WiFi', 'Attached Bathroom'];
                if (Array.isArray(room.facilities)) {
                  facilitiesList = room.facilities;
                } else if (typeof room.facilities === 'string') {
                  try {
                    const parsed = JSON.parse(room.facilities);
                    if (Array.isArray(parsed)) facilitiesList = parsed;
                  } catch (e) {
                    facilitiesList = ['AC', 'TV', 'WiFi', 'Attached Bathroom'];
                  }
                }

                return (
                  <Card key={room.id} className="overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300 border-border">
                    <div className="relative h-48 w-full bg-muted">
                      <Image 
                        src={imageUrl} 
                        alt={room.name} 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                    <CardContent className="p-5 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold line-clamp-1">{room.name}</h3>
                        <div className="text-right">
                          <span className="font-bold text-red-600 text-lg">₹{room.price}</span>
                          <span className="text-xs text-muted-foreground block">/night</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-muted-foreground mb-4">
                        <Users className="w-4 h-4 mr-1" />
                        <span>Up to {room.capacity} Guests</span>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-6 mt-auto">
                        {facilitiesList.slice(0, 4).map((facility: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="text-[10px] font-normal bg-muted">
                            {facility}
                          </Badge>
                        ))}
                      </div>

                      <Button asChild className="w-full bg-red-600 hover:bg-red-700 text-white mt-auto">
                        <Link href={`/rooms/${room.slug}`}>View Details</Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Rooms are being updated. Check back soon!
              </div>
            )}
          </div>
          
          <Button asChild variant="outline" className="w-full mt-8 md:hidden border-red-200 text-red-600">
            <Link href="/rooms">View All Rooms</Link>
          </Button>
        </div>
      </section>

      {/* 4. EVENTS PREVIEW */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/event-hall.jpeg" 
            alt="Event Hall Background" 
            fill 
            className="object-cover" 
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <Badge className="bg-red-600 hover:bg-red-700 text-white mb-6 border-0">Events & Celebrations</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Host Your Events at DigB Home</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                Make your special occasions memorable with our versatile event hall. Whether it's an intimate gathering or a grand celebration, our dedicated team ensures every detail is perfect.
              </p>
              
              <ul className="space-y-4 mb-10">
                {['Birthday Parties', 'Marriage & Reception', 'Business Meetings', 'Conferences', 'Family Functions'].map((type, i) => (
                  <li key={i} className="flex items-center text-gray-200">
                    <CheckCircle2 className="w-5 h-5 text-red-500 mr-3 shrink-0" />
                    <span>{type}</span>
                  </li>
                ))}
              </ul>
              
              <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white border-0">
                <Link href="/events">Enquire Now</Link>
              </Button>
            </div>
            
            <div className="hidden lg:block relative h-[500px] w-full rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl">
              <Image 
                src="/images/event-hall.jpeg" 
                alt="Event Hall Interior" 
                fill 
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOD PREVIEW */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center mb-4">
              <UtensilsCrossed className="w-10 h-10 text-red-600 mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold">DigB Food Junction</h2>
            </div>
            <p className="text-muted-foreground text-lg">Delicious home-style meals & home delivery</p>
          </div>

          <div className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900 rounded-xl p-6 mb-12 text-center shadow-sm">
            <h3 className="text-xl font-semibold text-red-800 dark:text-red-400 mb-2">Home Delivery Available!</h3>
            <p className="text-muted-foreground mb-4">Call us to place your order</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950">
                <a href="tel:9861849031"><Phone className="w-4 h-4 mr-2" /> 9861849031</a>
              </Button>
              <Button asChild variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950">
                <a href="tel:8480180144"><Phone className="w-4 h-4 mr-2" /> 8480180144</a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {foodItems.length > 0 ? (
              foodItems.map((item) => {
                const isVeg = (item as any).isVeg ?? (item as any).isVegetarian ?? true;
                const catName = (item as any).category?.name || 'Food';
                
                return (
                  <Card key={item.id} className="border-border hover:border-red-200 dark:hover:border-red-900 transition-colors">
                    <CardContent className="p-5 flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-3.5 h-3.5 rounded-sm border-2 flex items-center justify-center p-0.5 ${isVeg ? 'border-green-600' : 'border-red-600'}`}>
                             <div className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
                          </div>
                          <h4 className="font-semibold text-lg">{item.name}</h4>
                        </div>
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md inline-block mt-1">
                          {catName}
                        </span>
                      </div>
                      <div className="font-bold text-lg whitespace-nowrap ml-4 text-red-600">₹{item.price}</div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Menu is being updated. Check back soon.
              </div>
            )}
          </div>
          
          <div className="text-center">
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white">
              <Link href="/food">View Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 6. GALLERY PREVIEW */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">Gallery</h2>
            <Button asChild variant="ghost" className="text-red-600 hover:text-red-700 hidden md:flex">
              <Link href="/gallery">View Full Gallery <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.length > 0 ? (
              galleryImages.map((img) => (
                <div key={img.id} className="relative aspect-square rounded-xl overflow-hidden group">
                  <Image 
                    src={img.url} 
                    alt={(img as any).alt || "Gallery image"} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
              ))
            ) : (
              // Fallback placeholder images
              ['room-deluxe', 'event-hall', 'building-exterior', 'reception', 'room-family', 'temple'].map((img, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden group bg-muted">
                  <Image 
                    src={`/images/${img}.jpeg`} 
                    alt={`Gallery ${i}`} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
              ))
            )}
          </div>
          
          <Button asChild variant="outline" className="w-full mt-8 md:hidden border-red-200 text-red-600">
            <Link href="/gallery">View Full Gallery</Link>
          </Button>
        </div>
      </section>

      {/* 7. ALSO BOOK THROUGH */}
      {externalLinks.length > 0 && (
        <section className="py-16 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-xl font-medium text-muted-foreground mb-8">Also Find Us On</h3>
            <div className="flex flex-wrap justify-center gap-6">
              {externalLinks.map((link) => (
                <a 
                  key={link.id} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-card border border-border px-8 py-4 rounded-lg hover:shadow-md transition-shadow font-semibold text-lg flex items-center hover:border-red-200"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8 & 9. LOCATION & CONTACT SECTION */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Get In Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center shrink-0 mr-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Location</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      Swati Complex, Gandhi Chowk,<br />
                      Brajarajnagar, Jharsuguda,<br />
                      Odisha, India - 768216
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center shrink-0 mr-4">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                    <div className="flex flex-col gap-2">
                      <a href="tel:9861849031" className="text-lg text-muted-foreground hover:text-red-600 transition-colors font-medium">
                        +91 9861849031
                      </a>
                      <a href="tel:8480180144" className="text-lg text-muted-foreground hover:text-red-600 transition-colors font-medium">
                        +91 8480180144
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center shrink-0 mr-4">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                    <a href="mailto:digb_mini@yahoo.in" className="text-lg text-muted-foreground hover:text-red-600 transition-colors">
                      digb_mini@yahoo.in
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Map */}
            <div className="h-[400px] lg:h-full min-h-[400px] bg-muted rounded-2xl overflow-hidden border border-border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3714.2882206716035!2d83.9168923!3d21.8219357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a20d440026a8d6f%3A0xc665792f4da06b00!2sGandhi%20Chowk%2C%20Brajarajnagar%2C%20Odisha%20768216!5e0!3m2!1sen!2sin!4v1709876543210!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="DigB HOME Location Map"
              ></iframe>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
