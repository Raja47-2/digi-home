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
import { getFoodItem, updateFoodItem, getFoodCategories } from '@/lib/actions/admin';

export default function EditFoodItemPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [item, setItem] = useState<any>(null);
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
  const [isVeg, setIsVeg] = useState(true);

  useEffect(() => {
    Promise.all([
      getFoodItem(params.id),
      getFoodCategories()
    ]).then(([itemData, catData]) => {
      if (itemData) {
        setItem(itemData);
        setIsVeg(itemData.isVeg);
      } else {
        setError('Food item not found');
      }
      setCategories(catData);
      setFetching(false);
    });
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      categoryId: formData.get('categoryId') as string,
      isVeg,
      isAvailable: item.isAvailable,
      imageUrl: (formData.get('imageUrl') as string) || null,
    };

    try {
      const result = await updateFoodItem(params.id, data);
      if (result.error) {
        setError(result.error);
      } else {
        router.push('/admin/food');
        router.refresh();
      }
    } catch (err) {
      setError('An error occurred while updating the item.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="p-8">Loading item data...</div>;
  if (!item) return <div className="p-8 text-red-500">{error}</div>;

  return (
    <div className="space-y-6 pt-16 lg:pt-0 max-w-2xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin/food">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Food Item</h1>
          <p className="text-muted-foreground">Update details for {item.name}</p>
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
              <Input id="name" name="name" required defaultValue={item.name} />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="price">Price (₹)</Label>
                <Input id="price" name="price" type="number" step="0.01" min="0" required defaultValue={item.price} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="categoryId">Category</Label>
                <Select name="categoryId" required defaultValue={item.categoryId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea 
                id="description" 
                name="description" 
                defaultValue={item.description || ''}
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">Image URL (Optional)</Label>
              <Input id="imageUrl" name="imageUrl" defaultValue={item.imageUrl || ''} />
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
