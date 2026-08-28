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
import { Switch } from '@/components/ui/switch';
import { ArrowLeft } from 'lucide-react';
import { createFoodItem, getFoodCategories } from '@/lib/actions/admin';

export default function NewFoodItemPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
  const [isVeg, setIsVeg] = useState(true);

  useEffect(() => {
    getFoodCategories().then(data => {
      setCategories(data);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const categoryId = formData.get('categoryId') as string;
    
    if (!categoryId) {
      setError('Please select or create a category');
      setLoading(false);
      return;
    }
    
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      categoryId,
      isVeg,
      isAvailable: true,
      imageUrl: (formData.get('imageUrl') as string) || null,
    };

    try {
      const result = await createFoodItem(data);
      if (result.error) {
        setError(result.error);
      } else {
        router.push('/admin/food');
        router.refresh();
      }
    } catch (err) {
      setError('An error occurred while creating the item.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pt-16 lg:pt-0 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/food">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add Food Item</h1>
          <p className="text-muted-foreground">Add a new item to your menu.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Item Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md border border-red-200">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="name">Item Name</Label>
              <Input id="name" name="name" required placeholder="e.g. Paneer Butter Masala" />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹)</Label>
                <Input id="price" name="price" type="number" step="0.01" min="0" required placeholder="150" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="categoryId">Category</Label>
                <Select name="categoryId" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {categories.length === 0 && (
                  <p className="text-xs text-red-500 mt-1">No categories exist yet. Please create one first.</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea 
                id="description" 
                name="description" 
                placeholder="Brief description of the dish..."
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">Image URL (Optional)</Label>
              <Input id="imageUrl" name="imageUrl" placeholder="https://example.com/image.jpg" />
            </div>

            <div className="flex items-center space-x-2 border p-4 rounded-md">
              <Switch 
                id="isVeg" 
                checked={isVeg} 
                onCheckedChange={setIsVeg} 
                className={isVeg ? 'data-[state=checked]:bg-green-600' : 'data-[state=unchecked]:bg-red-600'}
              />
              <Label htmlFor="isVeg" className="flex-1 cursor-pointer">
                {isVeg ? 'Vegetarian (Green)' : 'Non-Vegetarian (Red)'}
              </Label>
            </div>

            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" asChild>
                <Link href="/admin/food">Cancel</Link>
              </Button>
              <Button type="submit" disabled={loading || categories.length === 0} className="bg-red-600 hover:bg-red-700">
                {loading ? 'Adding...' : 'Add Item'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
