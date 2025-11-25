import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Trash, Pencil } from 'lucide-react';

interface WebsiteData {
    id: number;
    name: string;
    tagline: string;
    phones: string[];
    emails: string[];
    address: string;
    logo?: string | null;
    url: string;
}

interface Props {
    websiteData: {
        data: WebsiteData[];
        links: { url: string | null; label: string; active: boolean }[];
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Website Data', href: route('website-data.index') },
];

export default function Index({ websiteData }: { websiteData:any }) {
    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this record?')) {
            router.delete(route('website-data.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Website Data List" />

                <div className="space-y-6">
                    <HeadingSmall
                        title="Website Data"
                        description="Manage website details and contact information"
                    />
                   
                

                <div className="flex items-center justify-between">
                        <Button asChild>
                            <Link href="/website-data/create">
                                Add New
                            </Link>
                        </Button>
                    </div>

                     <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                         <table className="min-w-full">
                        <thead className="bg-gray-100 dark:bg-gray-800">
                            <tr>
                                <th className="px-4 py-3 text-left">Id</th>
                                <th className="px-4 py-3 text-left">Logo</th>
                                <th className="px-4 py-3 text-left">Name</th>
                                <th className="px-4 py-3 text-left">Tagline</th>
                                <th className="px-4 py-3 text-left">Phones</th>
                                <th className="px-4 py-3 text-left">Emails</th>
                                <th className="px-4 py-3 text-left">URL</th>
                                <th className="px-4 py-3 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y dark:divide-gray-700">
                            {websiteData.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-6">
                                        <div className="flex justify-center items-center text-gray-500 text-sm">
                                                No Website Data Found.
                                            </div>
                                    </td>
                                </tr>
                            ) : (
                                websiteData.data.map((item:any) => (
                                    <tr key={item.id} className='className="hover:bg-gray-50 dark:hover:bg-gray-800/50"'>
                                        <td className="px-4 py-3">{item.id}</td>
                                        <td className="px-4 py-3">
                                            {item.logo ? (
                                                <img
                                                    src={`/storage/${item.logo}`}
                                                    alt={item.name}
                                                    className="w-10 h-10 object-contain rounded-md"
                                                />
                                            ) : (
                                                <span className="text-gray-400">No logo</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">{item.name}</td>
                                        <td className="px-4 py-3">{item.tagline}</td>
                                        <td className="px-4 py-3">{item.phones.join(', ')}</td>
                                        <td className="px-4 py-3">{item.emails.join(', ')}</td>
                                        <td className="px-4 py-3 text-blue-600 underline">
                                            <a href={item.url} target="_blank" rel="noopener noreferrer">
                                                {item.url}
                                            </a>
                                        </td>
                                        <td className="px-4 py-3 flex gap-2">
                                            

                                             <Button
                                                    variant="ghost"
                                                    size="icon" asChild>
                                                    <Link  href={route('website-data.edit', item.id)}>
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
                     {websiteData.total > websiteData.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {websiteData.links.map((link: any, index: number) => (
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
