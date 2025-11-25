import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Pencil, Trash } from 'lucide-react';

interface Service {
    id: number;
    key: string;
    title: string;
    lists: string[] | null;
    price_text: string;
    price_amount: number;
    link: string | null;
    is_active: boolean;
}

interface Props {
    services: Service[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Services', href: route('service.index') },
];

export default function Index({ services }: { services: any }) {
    const { delete: destroy, processing } = useForm();

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this service?')) {
            destroy(route('service.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Services" />

            <div className="p-4 space-y-6">
                <HeadingSmall
                    title="Services"
                    description="Manage all services"
                />

                <div className="flex items-center justify-between">
                    <Button asChild>
                        <Link href="/service/create">
                            Add New
                        </Link>
                    </Button>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <table className="min-w-full">
                        <thead className="bg-gray-100 dark:bg-gray-800">
                            <tr>
                                <th className="px-4 py-3 text-left">ID</th>
                                <th className="px-4 py-3 text-left">Key</th>
                                <th className="px-4 py-3 text-left">Title</th>
                                <th className="px-4 py-3 text-left">Lists</th>
                                <th className="px-4 py-3 text-left">Price Text</th>
                                <th className="px-4 py-3 text-left">Price Amount</th>
                                <th className="px-4 py-3 text-left">Active</th>
                                <th className="px-4 py-3 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y dark:divide-gray-700'>
                            {services.data.map((s: any) => (
                                <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="px-4 py-3">{s.id}</td>
                                    <td className="px-4 py-3">{s.key}</td>
                                    <td className="px-4 py-3">{s.title}</td>
                                    <td className="px-4 py-3">{s.lists?.join(', ')}</td>
                                    <td className="px-4 py-3">{s.price_text}</td>
                                    <td className="px-4 py-3">{s.price_amount}</td>
                                    <td className="px-4 py-3">
                                        {s.is_active ? (
                                            <span className="text-green-600">Active</span>
                                        ) : (
                                            <span className="text-red-600">Inactive</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 flex gap-2">

                                        <Button
                                            variant="ghost"
                                            size="icon" asChild>
                                            <Link href={route('service.edit', s.id)}>
                                                <Pencil className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handleDelete(s.id)}
                                        >
                                            <Trash className="h-4 w-4 text-red-500" />
                                        </Button>

                                    </td>
                                </tr>
                            ))}

                            {services.data.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-10">

                                        <div className="flex justify-center items-center text-gray-500 text-sm">
                                            No service found.
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    {services.total > services.per_page && (
                        <div className="border-t px-4 py-4 flex justify-center">
                            <div className="flex items-center gap-2">
                                {services.links.map((link: any, index: number) => (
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
        </AppLayout>
    );
}
