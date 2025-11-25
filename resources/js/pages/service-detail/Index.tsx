import { Head, Link,router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Trash, Pencil } from 'lucide-react';

interface Service {
    id: number;
    title: string;
}

interface ServiceDetails {
    id: number;
    service_id: number;
    service: Service;
    title: string;
    lists: string[];
    price_amount: number | null;
    price_text: string | null;
    price_full_text: string | null;
    caption: string | null;
    is_active: boolean;
}

interface Props {
    serviceDetails: ServiceDetails[];
    services: Service[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Service Details', href: route('service-detail.index') },
];

export default function Index({ serviceDetails }: { serviceDetails:any }) {
    const { delete: destroy, processing } = useForm();

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this item?')) {
            destroy(route('service-detail.destroy', id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Service Details" />

            <div className="p-4 space-y-6">
                <HeadingSmall
                    title="Service Details"
                    description="Manage all service detail entries"
                />

                <div className="flex items-center justify-between">
                    <Button asChild>
                        <Link href="/service-detail/create">
                            Add New
                        </Link>
                    </Button>
                </div>

                <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                    <table className="min-w-full">
                        <thead className="bg-gray-100 dark:bg-gray-800">
                            <tr>
                                <th className="px-4 py-3 text-left">ID</th>
                                <th className="px-4 py-3 text-left">Service</th>
                                <th className="px-4 py-3 text-left">Title</th>
                                <th className="px-4 py-3 text-left">Lists</th>
                                <th className="px-4 py-3 text-left">Price Amount</th>
                                <th className="px-4 py-3 text-left">Price Text</th>
                                <th className="px-4 py-3 text-left">Price Full Text</th>
                                <th className="px-4 py-3 text-left">Caption</th>
                                <th className="px-4 py-3 text-left">Active_Status</th>
                                <th className="px-4 py-3 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y dark:divide-gray-700'>
                            {serviceDetails.data.map((item:any) => (
                                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                    <td className="px-4 py-3">{item.id}</td>
                                    <td className="px-4 py-3">{item.service.title}</td>
                                    <td className="px-4 py-3">{item.title}</td>
                                    <td className="px-4 py-3">
                                        {item.lists && item.lists.length > 0 ? item.lists.join(', ') : 'N/A'}
                                    </td>
                                    <td className="px-4 py-3">{item.price_amount ?? 'N/A'}</td>
                                    <td className="px-4 py-3">{item.price_text ?? 'N/A'}</td>
                                    <td className="px-4 py-3">{item.price_full_text ?? 'N/A'}</td>
                                    <td className="px-4 py-3">{item.caption ?? 'N/A'}</td>
                                    <td className="px-4 py-3">
                                        {item.is_active ? (
                                            <span className="text-green-600">Active</span>
                                        ) : (
                                            <span className="text-red-600">Inactive</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 flex gap-2">

                                        <Button
                                            variant="ghost"
                                            size="icon" asChild>
                                            <Link href={route('service-detail.edit', { serviceDetails: item.id })}>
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
                            ))}

                            {serviceDetails.data.length === 0 && (
                                <tr>
                                    <td colSpan={10} className="py-10">

                                        <div className="flex justify-center items-center text-gray-500 text-sm">
                                            No service Details found.
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                     {serviceDetails.total > serviceDetails.per_page && (
                                                <div className="border-t px-4 py-4 flex justify-center">
                                                    <div className="flex items-center gap-2">
                                                        {serviceDetails.links.map((link: any, index: number) => (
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
