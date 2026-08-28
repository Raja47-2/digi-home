'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trash, Power } from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { updateRoomStatus, deleteRoom } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';

export default function RoomActions({ roomId, currentStatus }: { roomId: string, currentStatus: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleToggleStatus = async () => {
    setIsUpdating(true);
    const newStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    await updateRoomStatus(roomId, newStatus);
    setIsUpdating(false);
    router.refresh();
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await deleteRoom(roomId);
    setIsDeleting(false);
    setDeleteOpen(false);
    router.refresh();
  };

  return (
    <>
      <Button 
        variant="outline" 
        size="icon" 
        onClick={handleToggleStatus}
        disabled={isUpdating}
        title={currentStatus === 'ACTIVE' ? 'Deactivate' : 'Activate'}
      >
        <Power className={`h-4 w-4 ${currentStatus === 'ACTIVE' ? 'text-green-600' : 'text-gray-400'}`} />
      </Button>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" size="icon" className="text-red-600 hover:text-red-700 hover:bg-red-50">
            <Trash className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Room</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this room? This action cannot be undone and will remove all associated images.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
