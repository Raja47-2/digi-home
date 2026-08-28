import { prisma } from '@/lib/db';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import GalleryActions from '@/components/admin/GalleryActions';
import GalleryAddForm from '@/components/admin/GalleryAddForm';

export const dynamic = 'force-dynamic';

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const categoryFilter = searchParams.category || 'ALL';

  const whereClause: any = {};
  if (categoryFilter !== 'ALL') {
    whereClause.category = categoryFilter;
  }

  const images = await prisma.galleryImage.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' }
  });

  // Get distinct categories
  const categoriesObj = await prisma.galleryImage.findMany({
    select: { category: true },
    distinct: ['category'],
  });
  const categories = categoriesObj.map(c => c.category).filter(Boolean);

  return (
    <div className="space-y-6 pt-16 lg:pt-0">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gallery Management</h1>
        <p className="text-muted-foreground">Manage images displayed in the website gallery.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add New Image</CardTitle>
              <CardDescription>Upload a new image via URL.</CardDescription>
            </CardHeader>
            <CardContent>
              <GalleryAddForm existingCategories={categories as string[]} />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Filter by Category</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <a href="/admin/gallery" className={`px-3 py-1 text-sm rounded-full ${categoryFilter === 'ALL' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200'}`}>
                All
              </a>
              {categories.map((cat: any) => (
                <a 
                  key={cat} 
                  href={`/admin/gallery?category=${encodeURIComponent(cat)}`} 
                  className={`px-3 py-1 text-sm rounded-full ${categoryFilter === cat ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200'}`}
                >
                  {cat}
                </a>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {images.length === 0 ? (
              <div className="col-span-full p-8 text-center bg-gray-50 rounded-lg dark:bg-gray-800/50 text-gray-500">
                No images found. Add some images to your gallery.
              </div>
            ) : (
              images.map((image) => (
                <Card key={image.id} className="overflow-hidden group">
                  <div className="relative aspect-square">
                    <Image 
                      src={image.url} 
                      alt={image.alt || 'Gallery image'}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <GalleryActions imageId={image.id} />
                    </div>
                  </div>
                  <div className="p-3 bg-white dark:bg-gray-950">
                    <div className="text-sm font-medium truncate" title={image.alt || 'Untitled'}>
                      {image.alt || 'Untitled'}
                    </div>
                    {image.category && (
                      <Badge variant="outline" className="mt-1 text-xs">
                        {image.category}
                      </Badge>
                    )}
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
