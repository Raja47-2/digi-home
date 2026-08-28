import { prisma } from '@/lib/db';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  CalendarCheck, 
  Clock, 
  CheckCircle, 
  PartyPopper, 
  BedDouble, 
  UtensilsCrossed 
} from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    todaysBookingsCount,
    pendingRoomRequestsCount,
    confirmedBookingsCount,
    pendingEventsCount,
    activeRoomsCount,
    totalFoodItemsCount,
    recentRoomBookings,
    recentEventEnquiries
  ] = await Promise.all([
    prisma.roomBooking.count({
      where: {
        checkIn: {
          gte: today,
          lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
        }
      }
    }),
    prisma.roomBooking.count({ where: { status: 'PENDING' } }),
    prisma.roomBooking.count({ where: { status: 'CONFIRMED' } }),
    prisma.eventBooking.count({ where: { status: 'PENDING' } }),
    prisma.room.count({ where: { status: 'ACTIVE' } }),
    prisma.foodItem.count(),
    prisma.roomBooking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { room: { select: { name: true } } }
    }),
    prisma.eventBooking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' }
    })
  ]);

  const statCards = [
    { title: "Today's Check-ins", value: todaysBookingsCount, icon: CalendarCheck, color: "text-blue-600", bgColor: "bg-blue-100 dark:bg-blue-900/30" },
    { title: "Pending Room Requests", value: pendingRoomRequestsCount, icon: Clock, color: "text-yellow-600", bgColor: "bg-yellow-100 dark:bg-yellow-900/30" },
    { title: "Confirmed Bookings", value: confirmedBookingsCount, icon: CheckCircle, color: "text-green-600", bgColor: "bg-green-100 dark:bg-green-900/30" },
    { title: "Pending Events", value: pendingEventsCount, icon: PartyPopper, color: "text-purple-600", bgColor: "bg-purple-100 dark:bg-purple-900/30" },
    { title: "Active Rooms", value: activeRoomsCount, icon: BedDouble, color: "text-red-600", bgColor: "bg-red-100 dark:bg-red-900/30" },
    { title: "Food Items", value: totalFoodItemsCount, icon: UtensilsCrossed, color: "text-orange-600", bgColor: "bg-orange-100 dark:bg-orange-900/30" },
  ];

  return (
    <div className="space-y-6 pt-16 lg:pt-0">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back to the DigB HOME management portal.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`rounded-md p-2 ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Recent Room Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Room Bookings</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/bookings">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentRoomBookings.length === 0 ? (
              <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
                No recent bookings found.
              </div>
            ) : (
              <div className="space-y-4">
                {recentRoomBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{booking.customerName}</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.room.name} • {formatDate(booking.checkIn)}
                      </p>
                    </div>
                    <Badge variant={
                      booking.status === 'CONFIRMED' ? 'default' :
                      booking.status === 'PENDING' ? 'secondary' :
                      booking.status === 'CANCELLED' ? 'destructive' : 'outline'
                    }>
                      {booking.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Event Enquiries */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Event Enquiries</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/events">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentEventEnquiries.length === 0 ? (
              <div className="flex h-32 items-center justify-center text-sm text-muted-foreground">
                No recent event enquiries found.
              </div>
            ) : (
              <div className="space-y-4">
                {recentEventEnquiries.map((event) => (
                  <div key={event.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{event.customerName}</p>
                      <p className="text-sm text-muted-foreground">
                        {event.eventType} • {formatDate(event.eventDate)}
                      </p>
                    </div>
                    <Badge variant={
                      event.status === 'CONFIRMED' ? 'default' :
                      event.status === 'PENDING' ? 'secondary' :
                      event.status === 'CONTACTED' ? 'outline' : 'destructive'
                    }>
                      {event.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
