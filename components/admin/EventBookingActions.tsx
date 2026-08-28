'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, X, CheckCircle, PhoneCall, MoreHorizontal } from 'lucide-react';
import { updateEventBookingStatus } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';

export default function EventBookingActions({ eventId, currentStatus }: { eventId: string, currentStatus: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    try {
      await updateEventBookingStatus(eventId, newStatus);
      router.refresh();
    } catch (error) {
      console.error('Failed to update status', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0" disabled={loading}>
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {currentStatus === 'PENDING' && (
          <>
            <DropdownMenuItem onClick={() => handleStatusChange('CONTACTED')} className="text-purple-600">
              <PhoneCall className="mr-2 h-4 w-4" /> Mark Contacted
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange('CONFIRMED')} className="text-green-600">
              <Check className="mr-2 h-4 w-4" /> Confirm Booking
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange('CANCELLED')} className="text-red-600">
              <X className="mr-2 h-4 w-4" /> Cancel
            </DropdownMenuItem>
          </>
        )}

        {currentStatus === 'CONTACTED' && (
          <>
            <DropdownMenuItem onClick={() => handleStatusChange('CONFIRMED')} className="text-green-600">
              <Check className="mr-2 h-4 w-4" /> Confirm Booking
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange('CANCELLED')} className="text-red-600">
              <X className="mr-2 h-4 w-4" /> Cancel
            </DropdownMenuItem>
          </>
        )}
        
        {currentStatus === 'CONFIRMED' && (
          <>
            <DropdownMenuItem onClick={() => handleStatusChange('COMPLETED')} className="text-blue-600">
              <CheckCircle className="mr-2 h-4 w-4" /> Mark Completed
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange('CANCELLED')} className="text-red-600">
              <X className="mr-2 h-4 w-4" /> Cancel
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
