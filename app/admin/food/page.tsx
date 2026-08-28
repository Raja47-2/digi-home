import { prisma } from '@/lib/db';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { Plus, Edit } from 'lucide-react';
import FoodItemActions from '@/components/admin/FoodItemActions';
import FoodCategoryActions from '@/components/admin/FoodCategoryActions'; // Wait, let's omit for simplicity or implement it inline

export const dynamic = 'force-dynamic';

export default async function FoodMenuPage() {
  const categories = await prisma.foodCategory.findMany({
    orderBy: { name: 'asc' },
    include: {
      items: {
        orderBy: { name: 'asc' }
      }
    }
  });

  return (
    <div className="space-y-6 pt-16 lg:pt-0">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Food Menu</h1>
          <p className="text-muted-foreground">Manage your restaurant menu items and availability.</p>
        </div>
        <div className="flex gap-2">
          {/* <Button variant="outline" asChild>
            <Link href="/admin/food/categories">Manage Categories</Link>
          </Button> */}
          <Button asChild className="bg-red-600 hover:bg-red-700">
            <Link href="/admin/food/new">
              <Plus className="mr-2 h-4 w-4" /> Add Food Item
            </Link>
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        {categories.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center h-48 space-y-4">
              <p className="text-gray-500">No food categories or items found.</p>
              <Button asChild>
                <Link href="/admin/food/new">Add Your First Item</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          categories.map((category) => (
            <Card key={category.id}>
              <CardHeader className="bg-gray-50 dark:bg-gray-800/50 border-b pb-4">
                <CardTitle className="text-xl">{category.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50/50 dark:bg-gray-900/50 dark:text-gray-400 border-b">
                      <tr>
                        <th className="px-4 py-3 w-1/3">Item Name</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.items.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-4 py-6 text-center text-gray-500 text-xs">
                            No items in this category.
                          </td>
                        </tr>
                      ) : (
                        category.items.map((item) => (
                          <tr key={item.id} className="border-b last:border-0 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                            <td className="px-4 py-3">
                              <div className="font-medium text-gray-900 dark:text-white">{item.name}</div>
                              {item.description && (
                                <div className="text-xs text-gray-500 mt-1 line-clamp-1">{item.description}</div>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant="outline" className={item.isVeg ? 'text-green-600 border-green-600' : 'text-red-600 border-red-600'}>
                                {item.isVeg ? 'Veg' : 'Non-Veg'}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 font-medium">
                              {formatPrice(item.price)}
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant={item.isAvailable ? 'default' : 'secondary'} className={item.isAvailable ? 'bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400' : ''}>
                                {item.isAvailable ? 'Available' : 'Unavailable'}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Button variant="outline" size="icon" asChild>
                                  <Link href={`/admin/food/${item.id}/edit`}>
                                    <Edit className="h-4 w-4" />
                                  </Link>
                                </Button>
                                <FoodItemActions itemId={item.id} isAvailable={item.isAvailable} />
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
