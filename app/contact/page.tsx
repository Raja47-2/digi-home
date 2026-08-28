import { Metadata } from "next"
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Contact Us | DigB HOME Lodging & Boarding",
  description: "Contact DigB HOME in Brajarajnagar, Jharsuguda, Odisha. Call 9861849031 or 8480180144 for room bookings, event reservations, and food orders.",
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Contact DigB HOME</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We are always here to assist you with room reservations, banquet hall inquiries, and DigB Food Junction orders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 border rounded-2xl bg-card space-y-6 shadow-sm border-red-100 dark:border-red-950">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 rounded-full">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Call Us Direct</h2>
                <p className="text-sm text-muted-foreground">For room booking, events & food delivery</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a 
                href="tel:9861849031" 
                className="flex items-center justify-between p-4 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-all shadow-md group"
              >
                <span>+91 9861849031</span>
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="tel:8480180144" 
                className="flex items-center justify-between p-4 rounded-xl bg-muted font-bold text-foreground hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-600 transition-all border group"
              >
                <span>+91 8480180144</span>
                <Phone className="w-5 h-5 text-red-600 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div className="p-8 border rounded-2xl bg-card space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-full">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Email Us</h2>
                <p className="text-sm text-muted-foreground">Write to us for business inquiries</p>
              </div>
            </div>

            <a 
              href="mailto:digb_mini@yahoo.in" 
              className="flex items-center justify-between p-4 rounded-xl bg-muted font-bold text-foreground hover:bg-accent transition-all border group text-lg"
            >
              <span>digb_mini@yahoo.in</span>
              <Mail className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            </a>

            <div className="pt-2 flex items-center gap-3 text-sm text-muted-foreground border-t">
              <Clock className="w-4 h-4 text-red-600 shrink-0" />
              <span>Reception desk available 24 hours a day, 7 days a week.</span>
            </div>
          </div>
        </div>

        {/* LOCATION & MAP */}
        <div className="p-8 border rounded-2xl bg-card space-y-6 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 rounded-full mt-1">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Our Location</h2>
                <p className="text-muted-foreground font-medium mt-1">
                  DIGB HOME — Lodging & Boarding<br/>
                  Swati Complex, Gandhi Chowk, Brajarajnagar<br/>
                  Jharsuguda, Odisha — 768216, India
                </p>
              </div>
            </div>
            
            <Button asChild className="bg-red-600 hover:bg-red-700 font-bold shrink-0">
              <a href="https://maps.google.com/?q=DigB+Home+Brajarajnagar+Jharsuguda" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Open in Google Maps
              </a>
            </Button>
          </div>

          <div className="aspect-[21/9] w-full rounded-xl overflow-hidden border bg-muted relative">
            <iframe 
              title="DigB Home Google Maps Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14811.2345678!2d83.9167!3d21.8167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a20e4b123456789%3A0x1234567890abcdef!2sGandhi%20Chowk%2C%20Brajarajnagar%2C%20Jharsuguda%2C%20Odisha!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin" 
              className="w-full h-full border-0" 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
