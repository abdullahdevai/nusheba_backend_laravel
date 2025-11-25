import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Trash, Pencil } from 'lucide-react';

interface SocialMedia {
    id: number;
    title: string;
    icon?: string;
    link: string;
    is_active: boolean;
}

interface Props {
    socialMedia: {
        data: SocialMedia[];
        links: { url: string | null; label: string; active: boolean }[];
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Social Media', href: route('social-media.index') },
];

export default function Index({ socialMedia }: { socialMedia:any }) {
    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this social media entry?')) {
            router.delete(route('social-media.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Social Media List" />

                <div className="space-y-6">
                    <HeadingSmall
                        title="Social Media"
                        description="Manage social media links and icons"
                    />
                   
                 <div className="flex items-center justify-between">
                                        <Button asChild>
                                            <Link href="/social-media/create">
                                                Add New
                                            </Link>
                                        </Button>
                                    </div> 

                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <table className="min-w-full">
                        <thead className="bg-gray-100 dark:bg-gray-800">
                            <tr>
                                <th className="px-4 py-3 text-left">Id</th>
                                <th className="px-4 py-3 text-left">Icon</th>
                                <th className="px-4 py-3 text-left">Title</th>
                                <th className="px-4 py-3 text-left">Link</th>
                                <th className="px-4 py-3 text-left">Active</th>
                                <th className="px-4 py-3 text-left ">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y dark:divide-gray-700">
                            {socialMedia.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-10">
                                         <div className="flex justify-center items-center text-gray-500 text-sm">
                                                No social Media Found.
                                            </div>
                                    </td>
                                </tr>
                            ) : (
                                socialMedia.data.map((item:any) => (
                                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-4 py-3">{item.id}</td>
                                        <td className="px-4 py-3">
                                            {item.icon ? (
                                                <img
                                                    src={`/storage/${item.icon}`}
                                                    alt={item.title}
                                                    className="w-14 h-14 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="text-gray-400">No icon</div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">{item.title}</td>
                                        <td className="px-4 py-3 text-blue-600 underline">
                                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                                                {item.link}
                                            </a>
                                        </td>
                                        <td className="px-4 py-3">
                                            {item.is_active ? (
                                                <span className="px-2 py-1  text-green-700 rounded-full ">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1  text-red-700 rounded-full ">
                                                    Inactive
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 flex gap-2">
                                    
                                             <Button
                                                    variant="ghost"
                                                    size="icon" asChild>
                                                    <Link href={route('social-media.edit', item.id)}>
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
                     {socialMedia.total > socialMedia.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {socialMedia.links.map((link: any, index: number) => (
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
