'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createGalleryImage } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function GalleryAddForm({ existingCategories = [] }: { existingCategories?: string[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isCustomCategory, setIsCustomCategory] = useState(existingCategories.length === 0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const categoryType = formData.get('categoryType');
    
    let category = '';
    if (isCustomCategory) {
      category = formData.get('customCategory') as string;
    } else {
      category = formData.get('category') as string;
    }

    const data = {
      url: formData.get('url') as string,
      alt: formData.get('alt') as string,
      category,
    };

    try {
      await createGalleryImage(data);
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } catch (err) {
      setError('Failed to add image');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500 text-sm">{error}</div>}
      
      <div className="space-y-2">
        <Label htmlFor="url">Image URL</Label>
        <Input id="url" name="url" type="url" required placeholder="https://example.com/image.jpg" />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="alt">Description (Alt text)</Label>
        <Input id="alt" name="alt" placeholder="e.g. Hotel Front View" />
      </div>

      <div className="space-y-2">
        <Label>Category</Label>
        {existingCategories.length > 0 && (
          <div className="flex items-center gap-2 mb-2">
            <button 
              type="button" 
              className={`text-xs px-2 py-1 rounded ${!isCustomCategory ? 'bg-gray-200 dark:bg-gray-800' : ''}`}
              onClick={() => setIsCustomCategory(false)}
            >
              Select Existing
            </button>
            <button 
              type="button" 
              className={`text-xs px-2 py-1 rounded ${isCustomCategory ? 'bg-gray-200 dark:bg-gray-800' : ''}`}
              onClick={() => setIsCustomCategory(true)}
            >
              Add New
            </button>
          </div>
        )}

        {!isCustomCategory && existingCategories.length > 0 ? (
          <Select name="category" required>
            <SelectTrigger>
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {existingCategories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Input id="customCategory" name="customCategory" required placeholder="e.g. Exterior" />
        )}
      </div>
      
      <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={loading}>
        {loading ? 'Adding...' : 'Add Image'}
      </Button>
    </form>
  );
}
