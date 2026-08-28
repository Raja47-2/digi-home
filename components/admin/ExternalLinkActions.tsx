'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Trash, Power } from 'lucide-react';
import { updateExternalLinkStatus, deleteExternalLink } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';

export default function ExternalLinkActions({ linkId, isActive }: { linkId: string, isActive: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    await updateExternalLinkStatus(linkId, !isActive);
    setLoading(false);
    router.refresh();
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this link?')) {
      setLoading(true);
      await deleteExternalLink(linkId);
      setLoading(false);
      router.refresh();
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <Button 
        variant="outline" 
        size="icon" 
        onClick={handleToggle}
        disabled={loading}
        title={isActive ? 'Deactivate' : 'Activate'}
      >
        <Power className={`h-4 w-4 ${isActive ? 'text-green-600' : 'text-gray-400'}`} />
      </Button>
      <Button 
        variant="outline" 
        size="icon" 
        onClick={handleDelete}
        disabled={loading}
        className="text-red-600 hover:text-red-700 hover:bg-red-50"
        title="Delete"
      >
        <Trash className="h-4 w-4" />
      </Button>
    </div>
  );
}
