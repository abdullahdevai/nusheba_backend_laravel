import { Head, Link, router } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import HeadingSmall from "@/components/heading-small";
import { type BreadcrumbItem } from "@/types";
import { Button } from '@/components/ui/button';
import { Trash, Pencil } from 'lucide-react';

interface HomeFaq {
    id: number;
    question: string;
    answer: string;
    is_active: boolean;
}

export default function Index({ homeFaq }: { homeFaq: any }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: "Home FAQ", href: route("home-faq.index") },
        { title: "List", href: "#" },
    ];

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this item?")) {
            router.delete(route("home-faq.destroy", id));
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Home FAQ List" />

                <div className="space-y-6">
                    <HeadingSmall title="Home FAQ" description="Manage FAQ items" />

                    <div className="flex items-center justify-between">
                        <Button asChild>
                            <Link href="/home-faq/create">
                                Add New
                            </Link>
                        </Button>
                    </div>


                    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
                        <table className="min-w-full">
                            <thead className="bg-gray-100 dark:bg-gray-800">
                                <tr>
                                    <th className="px-4 py-3 text-left ">Id</th>
                                    <th className="px-4 py-3 text-left ">Question</th>
                                    <th className="px-4 py-3 text-left">Answer</th>
                                    <th className="px-4 py-3 text-left ">Active_Staus</th>
                                    <th className="px-4 py-3 text-left ">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y dark:divide-gray-700">
                                {homeFaq.data.map((item:any) => (
                                    <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50" >
                                        <td className="px-4 py-3 ">{item.id}</td>
                                        <td className="px-4 py-3 ">{item.question}</td>
                                        <td className="px-4 py-3 ">{item.answer}</td>
                                        <td className="px-4 py-3">
                                            {item.is_active ? (
                                                <span className="text-green-600 font-semibold">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="text-red-600 font-semibold">
                                                    Inactive
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 flex gap-2">
                                            
                                            <Button
                                                variant="ghost"
                                                size="icon" asChild>
                                                <Link href={route("home-faq.edit", item.id)}>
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
                                {homeFaq.data.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="py-10">
                                            <div className="flex justify-center items-center text-gray-500 text-sm">
                                                No FAQ found.
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                         {homeFaq.total > homeFaq.per_page && (
                            <div className="border-t px-4 py-4 flex justify-center">
                                <div className="flex items-center gap-2">
                                    {homeFaq.links.map((link: any, index: number) => (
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
