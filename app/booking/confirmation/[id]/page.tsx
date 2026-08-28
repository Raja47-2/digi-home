import Link from "next/link"
import { CheckCircle2, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function BookingConfirmationPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[70vh]">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <CheckCircle2 className="w-24 h-24 text-green-500 animate-in zoom-in duration-500" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Booking Request Submitted</h1>
          <p className="text-muted-foreground text-lg">Thank you for choosing DigB Home</p>
        </div>

        <div className="bg-muted rounded-xl p-6 border space-y-2">
          <p className="text-sm text-muted-foreground uppercase font-semibold tracking-wider">Your Request ID</p>
          <p className="text-2xl font-mono font-bold text-red-600">{params.id}</p>
        </div>

        <div className="bg-card border rounded-xl p-6 text-sm text-left shadow-sm space-y-4">
          <div className="p-4 bg-red-50 dark:bg-red-950/30 rounded-lg text-red-800 dark:text-red-200 text-center font-medium border border-red-100 dark:border-red-900">
            Our team will contact you on your provided phone number to confirm availability.
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <Button asChild size="lg" className="w-full bg-red-600 hover:bg-red-700">
            <a href="tel:9861849031">
              <Phone className="w-4 h-4 mr-2" />
              Call DigB Home
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
