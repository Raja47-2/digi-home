import { Metadata } from "next"
import Link from "next/link"
import { Users, PartyPopper, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Events & Banquets | DigB HOME Brajarajnagar",
  description: "Host your perfect events, marriages, parties, and corporate meetings at DigB HOME's spacious event halls.",
}

export default function EventsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/event-hall.jpeg)' }}
        />
        <div className="relative z-20 container mx-auto px-4 text-center text-white space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Host Your Perfect Event</h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-200">
            From intimate family functions to grand marriages, we provide the perfect venue for your memorable moments.
          </p>
          <Button size="lg" className="bg-red-600 hover:bg-red-700 text-lg mt-4" asChild>
            <Link href="/events/book">Enquire Now</Link>
          </Button>
        </div>
      </section>

      {/* EVENT TYPES */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold">Events We Cater To</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">We have the facilities and expertise to make any gathering successful.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Marriage & Reception", desc: "Grand celebrations with catering and decoration support." },
            { title: "Birthday Parties", desc: "Fun-filled spaces for kids and adults with customizable setups." },
            { title: "Corporate Meetings", desc: "Professional environment with seating arrangements for productivity." },
            { title: "Conferences", desc: "Large capacity hall suitable for presentations and seminars." },
            { title: "Family Functions", desc: "Intimate gatherings, anniversaries, and get-togethers." },
            { title: "Ring Ceremonies", desc: "Elegant spaces for your special pre-wedding moments." },
          ].map((event, i) => (
            <div key={i} className="p-6 border rounded-xl bg-card hover:shadow-md transition-shadow">
              <PartyPopper className="w-8 h-8 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
              <p className="text-muted-foreground">{event.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-20 bg-muted/50 border-t">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Hall Facilities</h2>
                <p className="text-muted-foreground text-lg">Our AC banquet hall is equipped with everything you need for a successful event.</p>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Spacious Air-Conditioned Hall",
                  "Capacity of up to 200 Guests",
                  "In-house Catering (DigB Food Junction)",
                  "Customizable Seating Arrangements",
                  "Decoration Assistance Available",
                  "Ample Parking Space Nearby"
                ].map((facility, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-medium">{facility}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" className="bg-red-600 hover:bg-red-700 w-full sm:w-auto" asChild>
                <Link href="/events/book">Book Your Event</Link>
              </Button>
            </div>
            
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl border">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: 'url(/images/event-hall.jpeg)' }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
