import { Head, Link, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Trash, Pencil } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Hero Homes', href: '/heroHome' },
];

type HeroHome = {
  id: number;
  title: string;
  description?: string;
  image?: string;
};

type Props = {
  heroHomes: HeroHome[];
};

export default function Index({ heroHomes }:{ heroHomes: any}) {
  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this Hero Home?')) {
      router.delete(`/heroHome/${id}`);
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className='p-4'>
        <Head title="Hero Homes" />

        <div className="space-y-6">
          <HeadingSmall title="Hero Homes" description="Manage your Hero Homes" />

          <div className="flex items-center justify-between">
            <Button asChild>
              <Link href="/heroHome/create">
                Add New
              </Link>
            </Button>
          </div>

          <div className='overflow-hidden rounded-xl border bg-card shadow-sm'>
            <table className="min-w-full ">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left">Id</th>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Description</th>
                  <th className="px-4 py-3 text-left">Image</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                {heroHomes.data.map((hero:any) => (
                  <tr key={hero.id}>
                    <td className="px-4 py-3">{hero.id}</td>
                    <td className="px-4 py-3">{hero.title}</td>
                    <td className="px-4 py-3">{hero.description}</td>
                    <td className="px-4 py-3">
                      {hero.image ? (
                        <img
                          src={`/storage/${hero.image}`}
                          alt={hero.title}
                          className="w-14 h-14 rounded-full object-cover"
                        />
                      ) : (
                        <div className="text-gray-400">No Image</div>
                      )}
                    </td>
                    <td className="px-4 py-3 space-x-2">
                      <Button
                        variant="ghost"
                        size="icon" asChild>
                        <Link href={`/heroHome/${hero.id}/edit`}>
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(hero.id)}
                      >
                        <Trash className="h-4 w-4 text-red-500" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {heroHomes.data.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10">
                      <div className="flex justify-center items-center text-gray-500 text-sm">
                        No Hero Data found.
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
             {heroHomes.total > heroHomes.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {heroHomes.links.map((link: any, index: number) => (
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
