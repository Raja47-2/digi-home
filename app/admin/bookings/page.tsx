import { prisma } from '@/lib/db';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { formatDate } from '@/lib/utils';
import { Phone, Search } from 'lucide-react';
import BookingActions from '@/components/admin/BookingActions';

export const dynamic = 'force-dynamic';

export default async function RoomBookingsPage({
  searchParams,
}: {
  searchParams: { status?: string; search?: string };
}) {
  const statusFilter = searchParams.status || 'ALL';
  const searchQuery = searchParams.search || '';

  const whereClause: any = {};
  
  if (statusFilter !== 'ALL') {
    whereClause.status = statusFilter;
  }

  if (searchQuery) {
    whereClause.OR = [
      { customerName: { contains: searchQuery, mode: 'insensitive' } },
      { id: { contains: searchQuery, mode: 'insensitive' } }
    ];
  }

  const bookings = await prisma.roomBooking.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
    include: {
      room: {
        select: { name: true }
      }
    }
  });

  return (
    <div className="space-y-6 pt-16 lg:pt-0">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Room Bookings</h1>
        <p className="text-muted-foreground">Manage all room booking requests and confirmations.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-4">
          <CardTitle>All Bookings</CardTitle>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <form>
                {statusFilter !== 'ALL' && <input type="hidden" name="status" value={statusFilter} />}
                <Input 
                  name="search"
                  type="search" 
                  placeholder="Search name or ID..." 
                  className="pl-8 w-full sm:w-64"
                  defaultValue={searchQuery}
                />
              </form>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
              {['ALL', 'PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'].map((status) => (
                <Button 
                  key={status}
                  variant={statusFilter === status ? 'default' : 'outline'}
                  size="sm"
                  asChild
                  className={statusFilter === status ? 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900' : ''}
                >
                  <Link href={`/admin/bookings?status=${status}${searchQuery ? `&search=${searchQuery}` : ''}`}>
                    {status.charAt(0) + status.slice(1).toLowerCase()}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                <tr>
                  <th className="px-4 py-3">ID / Date</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Room</th>
                  <th className="px-4 py-3">Check In/Out</th>
                  <th className="px-4 py-3">Guests</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                      No bookings found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-4 py-3 font-mono text-xs">
                        <div className="text-gray-900 dark:text-gray-100">{booking.id.substring(0, 8)}...</div>
                        <div className="text-gray-500">{formatDate(booking.createdAt)}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900 dark:text-white">{booking.customerName}</div>
                        <a href={`tel:${booking.customerPhone}`} className="text-blue-600 hover:underline flex items-center gap-1 mt-1 text-xs">
                          <Phone className="h-3 w-3" /> {booking.customerPhone}
                        </a>
                      </td>
                      <td className="px-4 py-3">
                        {booking.room.name}
                      </td>
                      <td className="px-4 py-3">
                        <div className="whitespace-nowrap">In: {formatDate(booking.checkIn)}</div>
                        <div className="whitespace-nowrap text-gray-500">Out: {formatDate(booking.checkOut)}</div>
                      </td>
                      <td className="px-4 py-3">
                        {booking.guests}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={
                          booking.status === 'CONFIRMED' ? 'default' :
                          booking.status === 'PENDING' ? 'secondary' :
                          booking.status === 'COMPLETED' ? 'outline' : 'destructive'
                        } className={
                          booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400' :
                          booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          booking.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400' : ''
                        }>
                          {booking.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <BookingActions bookingId={booking.id} currentStatus={booking.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
