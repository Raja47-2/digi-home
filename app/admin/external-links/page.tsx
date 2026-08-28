import { prisma } from '@/lib/db';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import ExternalLinkActions from '@/components/admin/ExternalLinkActions';
import { Badge } from '@/components/ui/badge';
import ExternalLinkAddForm from '@/components/admin/ExternalLinkAddForm';

export const dynamic = 'force-dynamic';

export default async function ExternalLinksPage() {
  let links: any[] = [];
  try {
    links = await prisma.externalBookingLink.findMany({
      orderBy: { displayOrder: 'asc' }
    });
  } catch (e) {
    console.error("Error fetching external links:", e);
  }

  return (
    <div className="space-y-6 pt-16 lg:pt-0 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">External Booking Links</h1>
        <p className="text-muted-foreground">Manage links to OTA platforms like MakeMyTrip, Agoda, Booking.com</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Add New Link</CardTitle>
              <CardDescription>Add a new platform where customers can book your rooms.</CardDescription>
            </CardHeader>
            <CardContent>
              <ExternalLinkAddForm />
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Active Platforms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-800 dark:text-gray-400">
                    <tr>
                      <th className="px-4 py-3">Platform Name</th>
                      <th className="px-4 py-3">URL</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {links.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                          No external links added yet.
                        </td>
                      </tr>
                    ) : (
                      links.map((link) => (
                        <tr key={link.id} className="border-b dark:border-gray-700">
                          <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                            {link.platform}
                          </td>
                          <td className="px-4 py-3 text-gray-500 max-w-[200px] truncate">
                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline text-blue-600">
                              {link.url}
                            </a>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant={link.isActive ? 'default' : 'secondary'}>
                              {link.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <ExternalLinkActions linkId={link.id} isActive={link.isActive} />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
