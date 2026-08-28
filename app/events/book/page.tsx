"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, AlertCircle, Calendar, Phone, User, Mail, Clock, Users, Building, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { createEventBooking } from "@/lib/actions/booking"

export default function EventBookingPage() {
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
      eventType: formData.get("eventType") as string,
      eventDate: formData.get("eventDate") as string,
      startTime: formData.get("startTime") as string,
      endTime: formData.get("endTime") as string,
      numberOfGuests: Number(formData.get("numberOfGuests")),
      hallPreference: formData.get("hallPreference") as string,
      cateringRequirement: formData.get("cateringRequirement") as string,
      message: formData.get("message") as string,
    }

    try {
      const result = await createEventBooking(data)
      if (result.success && result.bookingId) {
        router.push(`/booking/confirmation/${result.bookingId}`)
      } else {
        setError(result.error || "Failed to submit event enquiry. Please check your inputs.")
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const todayStr = new Date().toISOString().split('T')[0]

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="text-center mb-8 space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Event Venue Enquiry</h1>
        <p className="text-muted-foreground">Book our spacious hall at DigB Home for marriages, birthdays, conferences, and parties.</p>
      </div>

      <Card className="border shadow-md">
        <CardHeader className="bg-red-50 dark:bg-red-950/20 border-b">
          <CardTitle className="text-xl font-bold text-red-600 dark:text-red-500">Hall Reservation Form</CardTitle>
          <CardDescription>No payment is required online. DigB Home management will contact you to confirm details.</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-medium flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>{error}</div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="guestName" className="flex items-center gap-1.5 font-semibold">
                  <User className="w-4 h-4 text-red-600" />
                  Full Name *
                </Label>
                <Input id="guestName" name="guestName" required placeholder="Your full name" className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-1.5 font-semibold">
                  <Phone className="w-4 h-4 text-red-600" />
                  Phone Number *
                </Label>
                <Input id="phone" name="phone" type="tel" required placeholder="10-digit phone number" maxLength={10} className="h-11" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-1.5 font-semibold">
                  <Mail className="w-4 h-4 text-red-600" />
                  Email Address (Optional)
                </Label>
                <Input id="email" name="email" type="email" placeholder="your.email@example.com" className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="eventType" className="flex items-center gap-1.5 font-semibold">
                  <Building className="w-4 h-4 text-red-600" />
                  Event Category *
                </Label>
                <Select required name="eventType">
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select event type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MARRIAGE_RECEPTION">Marriage / Reception</SelectItem>
                    <SelectItem value="BIRTHDAY_PARTY">Birthday Party</SelectItem>
                    <SelectItem value="MEETING">Corporate Meeting</SelectItem>
                    <SelectItem value="CONFERENCE">Conference</SelectItem>
                    <SelectItem value="FAMILY_FUNCTION">Family Function</SelectItem>
                    <SelectItem value="OTHER">Other Function</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="eventDate" className="flex items-center gap-1.5 font-semibold">
                  <Calendar className="w-4 h-4 text-red-600" />
                  Event Date *
                </Label>
                <Input id="eventDate" name="eventDate" type="date" required min={todayStr} className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startTime" className="flex items-center gap-1.5 font-semibold">
                  <Clock className="w-4 h-4 text-red-600" />
                  Start Time *
                </Label>
                <Input id="startTime" name="startTime" type="time" required defaultValue="10:00" className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime" className="flex items-center gap-1.5 font-semibold">
                  <Clock className="w-4 h-4 text-red-600" />
                  End Time *
                </Label>
                <Input id="endTime" name="endTime" type="time" required defaultValue="18:00" className="h-11" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="numberOfGuests" className="flex items-center gap-1.5 font-semibold">
                  <Users className="w-4 h-4 text-red-600" />
                  Expected Guests *
                </Label>
                <Input id="numberOfGuests" name="numberOfGuests" type="number" required min="10" placeholder="e.g. 100" className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cateringRequirement" className="flex items-center gap-1.5 font-semibold">
                  <Utensils className="w-4 h-4 text-red-600" />
                  Catering Requirement
                </Label>
                <Input id="cateringRequirement" name="cateringRequirement" placeholder="e.g. DigB Food Junction / Veg Thali / Buffet" className="h-11" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="flex items-center gap-1.5 font-semibold">
                Additional Requirements / Special Decoration
              </Label>
              <Textarea 
                id="message" 
                name="message"
                placeholder="Stage setup, sound system, lighting, or specific catering instructions..." 
                className="min-h-[100px] resize-none"
              />
            </div>

            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 h-12 text-lg font-semibold shadow-md" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Submitting Enquiry...
                </>
              ) : (
                "Submit Event Enquiry Request"
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Our event manager will review your enquiry and contact your phone number to discuss dates, pricing, and hall arrangements.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
