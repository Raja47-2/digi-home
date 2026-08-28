'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createExternalLink } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';

export default function ExternalLinkAddForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = {
      platformName: formData.get('platformName') as string,
      url: formData.get('url') as string,
      isActive: true,
      displayOrder: 0,
    };

    try {
      await createExternalLink(data);
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } catch (err) {
      setError('Failed to add link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500 text-sm">{error}</div>}
      
      <div className="space-y-2">
        <Label htmlFor="platformName">Platform Name</Label>
        <Input id="platformName" name="platformName" required placeholder="e.g. MakeMyTrip" />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="url">Booking URL</Label>
        <Input id="url" name="url" type="url" required placeholder="https://..." />
      </div>
      
      <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={loading}>
        {loading ? 'Adding...' : 'Add Link'}
      </Button>
    </form>
  );
}
