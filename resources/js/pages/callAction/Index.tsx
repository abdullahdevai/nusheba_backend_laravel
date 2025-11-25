import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Pencil, Trash } from 'lucide-react';

interface CallAction {
    id: number;
    title: string;
    details: string;
    phone: string;
    email: string;
    created_at: string;
}

interface Props {
    callAction: CallAction[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Call To Action',
        href: route('callAction.index')
    },
];

export default function Index({ callAction }: { callAction: any }) {
    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this record?')) {
            router.delete(route('callAction.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className='p-4'>
                <Head title="Call To Action" />
                <div className="space-y-6">
                    <HeadingSmall
                        title="Call To Action"
                        description="Manage all your call to action entries"
                    />

                    <div className="flex items-center justify-between">
                        <Button asChild>
                            <Link href="/callAction/create">
                                Add New
                            </Link>
                        </Button>
                    </div>

                    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                        <table className="min-w-full">
                            <thead className="bg-gray-100 dark:bg-gray-800">
                                <tr>
                                    <th className="px-4 py-3 text-left">Id</th>
                                    <th className="px-4 py-3 text-left">Title</th>
                                    <th className="px-4 py-3 text-left">Details</th>
                                    <th className="px-4 py-3 text-left">Phone</th>
                                    <th className="px-4 py-3 text-left">Email</th>
                                    <th className="px-4 py-3 text-left">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y dark:divide-gray-700">
                                {callAction.data.length > 0 ? (
                                    callAction.data.map((item: any) => (
                                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                            <td className="px-4 py-3">{item.id}</td>
                                            <td className="px-4 py-3">{item.title}</td>
                                            <td className="px-4 py-3">{item.details}</td>
                                            <td className="px-4 py-3">{item.phone}</td>
                                            <td className="px-4 py-3">{item.email}</td>
                                            <td className="px-4 py-3 flex gap-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/callAction/${item.id}/edit`}>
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
                                ) : (
                                    <tr>
                                        <td colSpan={6} className='py-10'>
                                            <div className="flex justify-center items-center text-gray-500 text-sm">
                                                No Call Data found.
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                        {/* {callAction.total > callAction.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {callAction.links.map((link: any, index: number) => (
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
                        )} */}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
