import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Trash, Pencil } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'FAQ', href: route('faq.index') },
];

export default function Index({ faqs }: { faqs: any}) {
    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this record?')) {
            router.delete(route('faq.destroy', id));
        }
    };
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="FAQ List" />
                <div className="space-y-6">
                    <HeadingSmall
                        title="FAQ List"
                        description="Manage your frequently asked questions"
                    />

                    <div className="flex items-center justify-between">
                       
                        <Button asChild>
                            <Link href="/faq/create">
                                Add New
                            </Link>
                        </Button>

                    </div>

                    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                        <table className="min-w-full">
                            <thead className="bg-gray-100 dark:bg-gray-800">
                                <tr>
                                    <th className="px-4 py-3 text-left">
                                         Id
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Service
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Question
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Answer
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Active
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y dark:divide-gray-700">
                                {faqs.data.map((faq:any) => (
                                    <tr key={faq.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-4 py-3">
                                            {faq.id}
                                        </td>
                                        <td className="px-4 py-3">
                                            {faq.service.title}
                                        </td>
                                        <td className="px-4 py-3">
                                            {faq.question}
                                        </td>
                                        <td className="px-4 py-3">
                                            {faq.answer}
                                        </td>
                                        <td className="px-4 py-3">
                                           {faq.is_active ? (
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
                                                <Link
                                                    href={route('faq.edit', faq.id)}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleDelete(faq.id)}
                                            >
                                                <Trash className="h-4 w-4 text-red-500" />
                                            </Button>

                                        </td>
                                    </tr>
                                ))}
                                {faqs.data.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className=" py-10 ">
                                            <div className="flex justify-center items-center text-gray-500 text-sm">
                                                No FAQ Found.
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                         {faqs.total > faqs.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {faqs.links.map((link: any, index: number) => (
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
