import { prisma } from '@/lib/db';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { Plus, Edit, Trash } from 'lucide-react';
import RoomActions from '@/components/admin/RoomActions';

export const dynamic = 'force-dynamic';

export default async function AdminRoomsPage() {
  const rooms = await prisma.room.findMany({
    orderBy: { name: 'asc' },
    include: {
      images: {
        take: 1
      }
    }
  });

  return (
    <div className="space-y-6 pt-16 lg:pt-0">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Room Management</h1>
          <p className="text-muted-foreground">Manage your lodging rooms, pricing, and availability.</p>
        </div>
        <Button asChild className="bg-red-600 hover:bg-red-700">
          <Link href="/admin/rooms/new">
            <Plus className="mr-2 h-4 w-4" /> Add New Room
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Rooms</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                <tr>
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Price (per night)</th>
                  <th className="px-4 py-3">Capacity</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                      No rooms found. Add a room to get started.
                    </td>
                  </tr>
                ) : (
                  rooms.map((room) => (
                    <tr key={room.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-4 py-3">
                        {room.images[0] ? (
                          <div className="relative h-12 w-16 overflow-hidden rounded-md">
                            <Image 
                              src={room.images[0].url} 
                              alt={room.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className="h-12 w-16 bg-gray-200 dark:bg-gray-800 rounded-md flex items-center justify-center text-xs text-gray-500">
                            No image
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                        {room.name}
                      </td>
                      <td className="px-4 py-3">
                        {formatPrice(room.price)}
                      </td>
                      <td className="px-4 py-3">
                        {room.capacity} guests
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={
                          room.status === 'ACTIVE' ? 'default' :
                          room.status === 'INACTIVE' ? 'secondary' : 'destructive'
                        }>
                          {room.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="outline" size="icon" asChild>
                            <Link href={`/admin/rooms/${room.id}/edit`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>
                          <RoomActions roomId={room.id} currentStatus={room.status} />
                        </div>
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
