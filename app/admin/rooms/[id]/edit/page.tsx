'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import { getRoom, updateRoom } from '@/lib/actions/admin';

export default function EditRoomPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [room, setRoom] = useState<any>(null);

  useEffect(() => {
    getRoom(params.id).then((data) => {
      if (data) {
        setRoom(data);
      } else {
        setError('Room not found');
      }
      setFetching(false);
    });
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const facilities = formData.get('facilities') as string;
    
    // Process facilities into array
    const facilitiesArray = facilities.split(',').map(f => f.trim()).filter(Boolean);
    
    const data = {
      name: formData.get('name') as string,
      slug: formData.get('slug') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      capacity: parseInt(formData.get('capacity') as string),
      status: formData.get('status') as any,
      facilities: facilitiesArray,
      imageUrl: formData.get('imageUrl') as string,
    };

    try {
      const result = await updateRoom(params.id, data);
      if (result.error) {
        setError(result.error);
      } else {
        router.push('/admin/rooms');
        router.refresh();
      }
    } catch (err) {
      setError('An error occurred while updating the room.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="p-8">Loading room data...</div>;
  if (!room) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="space-y-6 pt-16 lg:pt-0 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/rooms">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Room</h1>
          <p className="text-muted-foreground">Update details for {room.name}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Room Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md border border-red-200">
                {error}
              </div>
            )}
            
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Room Name</Label>
                <Input 
                  id="name" 
                  name="name" 
                  required 
                  defaultValue={room.name}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug / URL Path</Label>
                <Input 
                  id="slug" 
                  name="slug" 
                  required 
                  defaultValue={room.slug}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                name="description" 
                required 
                defaultValue={room.description}
                className="min-h-[100px]"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹ per night)</Label>
                <Input id="price" name="price" type="number" step="0.01" min="0" required defaultValue={room.price} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacity (Guests)</Label>
                <Input id="capacity" name="capacity" type="number" min="1" required defaultValue={room.capacity} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select name="status" defaultValue={room.status}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="INACTIVE">Inactive</SelectItem>
                    <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="facilities">Facilities (comma separated)</Label>
              <Input 
                id="facilities" 
                name="facilities" 
                required 
                defaultValue={room.facilities?.join(', ')} 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">Primary Image URL</Label>
              <Input 
                id="imageUrl" 
                name="imageUrl" 
                required 
                defaultValue={room.images?.[0]?.url || ''} 
              />
            </div>

            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" asChild>
                <Link href="/admin/rooms">Cancel</Link>
              </Button>
              <Button type="submit" disabled={loading} className="bg-red-600 hover:bg-red-700">
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
