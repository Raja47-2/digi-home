'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trash } from 'lucide-react';
import { deleteGalleryImage } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';

export default function GalleryActions({ imageId }: { imageId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this image?')) {
      setLoading(true);
      await deleteGalleryImage(imageId);
      setLoading(false);
      router.refresh();
    }
  };

  return (
    <Button 
      variant="destructive" 
      size="icon" 
      onClick={handleDelete}
      disabled={loading}
      title="Delete Image"
      className="h-8 w-8 rounded-full"
    >
      <Trash className="h-4 w-4" />
    </Button>
  );
}
