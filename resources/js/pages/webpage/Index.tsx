import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Pencil, Trash } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Webpages', href: '/webpage' },
];

type Webpage = {
  id: number;
  title: string;
  href: string;
};

type Props = {
  webpages: Webpage[];
};

export default function Index({ webpages }: { webpages:any }) {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this webpage?')) {
      router.delete(`/webpage/${id}`);
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className='p-4'>
        <Head title="Webpages" />
        <div className="space-y-6">
          <HeadingSmall title="Webpages" description="Manage your webpages" />

          <div className="flex items-center justify-between">
            <Button asChild>
              <Link href="/webpage/create">
                Add New
              </Link>
            </Button>
          </div>

          <div className='overflow-hidden rounded-xl border bg-card shadow-sm'>
            <table className="min-w-full">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left">Id</th>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Href</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-gray-700">
                {webpages.data.map((page:any) => (
                  <tr key={page.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-4 py-3">{page.id}</td>
                    <td className="px-4 py-3">{page.title}</td>
                    <td className="px-4 py-3">
                      <a
                        href={page.href}
                        target="_blank"
                        className="text-indigo-500 hover:underline"
                      >
                        {page.href}
                      </a>
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon" asChild>
                        <Link href={`/webpage/${page.id}/edit`}>
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(page.id)}
                      >
                        <Trash className="h-4 w-4 text-red-500" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {webpages.data.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10">
                      <div className="flex justify-center items-center text-gray-500 text-sm">
                        No Webpages found.
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
             {webpages.total > webpages.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {webpages.links.map((link: any, index: number) => (
                                        <Button
                                            key={index}
                                            variant={link.active ? "default" : "outline"}
                                            size="sm"
                                            disabled={!link.url}
                                            onClick={() => link.url && router.visit(link.url)}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
          </div>
        </div>
      </div>

    </AppLayout>
  );
}
