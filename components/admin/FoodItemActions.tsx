'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trash, Eye, EyeOff } from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { updateFoodItemStatus, deleteFoodItem } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';

export default function FoodItemActions({ itemId, isAvailable }: { itemId: string, isAvailable: boolean }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleToggleStatus = async () => {
    setIsUpdating(true);
    await updateFoodItemStatus(itemId, !isAvailable);
    setIsUpdating(false);
    router.refresh();
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await deleteFoodItem(itemId);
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
        title={isAvailable ? 'Mark Unavailable' : 'Mark Available'}
      >
        {isAvailable ? <EyeOff className="h-4 w-4 text-gray-500" /> : <Eye className="h-4 w-4 text-green-600" />}
      </Button>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" size="icon" className="text-red-600 hover:text-red-700 hover:bg-red-50">
            <Trash className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Food Item</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this food item? This action cannot be undone.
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
