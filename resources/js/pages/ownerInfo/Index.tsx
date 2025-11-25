import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Pencil, Trash } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Owner Info', href: route('ownerInfo.index') },
];

interface OwnerInfo {
  id: number;
  name: string;
  title: string;
  speech?: string;
  avatar?: string;
}

interface Props {
  ownerInfo: {
    data: OwnerInfo[];
    links: { url: string | null; label: string; active: boolean }[];
  };
}


export default function Index({ ownerInfo }: {ownerInfo:any}) {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this owner info?')) {
      router.delete(route('ownerInfo.destroy', id));
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="p-4">
        <Head title="Owner Info List" />
        <div className="space-y-6">
          <HeadingSmall
            title="Owner Info"
            description="Manage website owner information"
          />

          <div className="flex items-center justify-between">
            <Button asChild>
              <Link href="/ownerInfo/create">
                Add New
              </Link>
            </Button>
          </div>

          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <table className="min-w-full">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left">Id</th>
                  <th className="px-4 py-3 text-left">Avatar</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Speech</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-gray-700">
                {ownerInfo.data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10">
                      <div className="flex justify-center items-center text-gray-500 text-sm">
                        No Owner Data found.
                      </div>
                    </td>
                  </tr>
                ) : (
                  ownerInfo.data.map((item:any) => (
                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-4 py-3">{item.id}</td>
                      <td className="px-4 py-3">
                        {item.avatar ? (
                          <img
                            src={`/storage/${item.avatar}`}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                        ) : (
                          <div className="text-gray-400">No image</div>
                        )}
                      </td>
                      <td className="px-4 py-3">{item.name}</td>
                      <td className="px-4 py-3">{item.title}</td>
                      <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 truncate max-w-xs">
                        {item.speech || '-'}
                      </td>
                      <td className="px-4 py-3 flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon" asChild>
                          <Link href={route('ownerInfo.edit', item.id)}>
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash className="h-4 w-4 text-red-500" />
                        </Button>

                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
             {ownerInfo.total > ownerInfo.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {ownerInfo.links.map((link: any, index: number) => (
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
