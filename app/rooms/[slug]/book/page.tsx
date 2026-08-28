"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Loader2, Calendar, User, Phone, Mail, FileText, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createRoomBooking } from "@/lib/actions/booking"

export default function RoomBookingPage({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const data = {
      guestName: formData.get("guestName") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      checkIn: formData.get("checkIn") as string,
      checkOut: formData.get("checkOut") as string,
      numberOfGuests: Number(formData.get("numberOfGuests")),
      roomId: params.slug, // fallback to slug if ID is not available directly
      specialRequest: formData.get("specialRequest") as string
    }

    try {
      const result = await createRoomBooking(data)
      if (result.success && result.bookingId) {
        router.push(`/booking/confirmation/${result.bookingId}`)
      } else {
        setError(result.error || "Failed to submit booking request. Please check your inputs.")
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const todayStr = new Date().toISOString().split('T')[0]

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Link href={`/rooms/${params.slug}`} className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Room Details
      </Link>

      <Card className="border shadow-md">
        <CardHeader className="bg-red-50 dark:bg-red-950/20 border-b">
          <CardTitle className="text-2xl font-bold text-red-600 dark:text-red-500">Room Booking Request</CardTitle>
          <CardDescription className="text-sm">
            Requesting reservation for <strong className="capitalize text-foreground font-semibold">{params.slug.replace(/-/g, ' ')}</strong> at DigB Home. 
            No payment required now.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-medium flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>{error}</div>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="guestName" className="flex items-center gap-1.5 font-semibold">
                <User className="w-4 h-4 text-red-600" />
                Full Name *
              </Label>
              <Input id="guestName" name="guestName" required placeholder="Enter your full name" className="h-11" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-1.5 font-semibold">
                  <Phone className="w-4 h-4 text-red-600" />
                  Phone Number *
                </Label>
                <Input id="phone" name="phone" type="tel" required placeholder="10-digit mobile number" maxLength={10} className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-1.5 font-semibold">
                  <Mail className="w-4 h-4 text-red-600" />
                  Email Address (Optional)
                </Label>
                <Input id="email" name="email" type="email" placeholder="your.email@example.com" className="h-11" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="checkIn" className="flex items-center gap-1.5 font-semibold">
                  <Calendar className="w-4 h-4 text-red-600" />
                  Check-In Date *
                </Label>
                <Input id="checkIn" name="checkIn" type="date" required min={todayStr} className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="checkOut" className="flex items-center gap-1.5 font-semibold">
                  <Calendar className="w-4 h-4 text-red-600" />
                  Check-Out Date *
                </Label>
                <Input id="checkOut" name="checkOut" type="date" required min={todayStr} className="h-11" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="numberOfGuests" className="flex items-center gap-1.5 font-semibold">
                <User className="w-4 h-4 text-red-600" />
                Number of Guests *
              </Label>
              <Input id="numberOfGuests" name="numberOfGuests" type="number" required min="1" max="20" defaultValue="2" className="h-11" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequest" className="flex items-center gap-1.5 font-semibold">
                <FileText className="w-4 h-4 text-red-600" />
                Special Requests (Optional)
              </Label>
              <Textarea id="specialRequest" name="specialRequest" placeholder="Any special arrival time or extra mattress requirements..." className="resize-none min-h-[100px]" />
            </div>

            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 h-12 text-lg font-semibold shadow-md" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Submitting Request...
                </>
              ) : (
                "Submit Room Booking Request"
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              By submitting, your request will be saved to DigB Home&apos;s system. Our receptionist will call your phone number to confirm availability.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
