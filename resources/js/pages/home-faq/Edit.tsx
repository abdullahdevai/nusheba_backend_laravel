import { Head, useForm } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import HeadingSmall from "@/components/heading-small";
import { type BreadcrumbItem } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface HomeFaq {
    id: number;
    question: string;
    answer: string;
    is_active: boolean;
}

export default function Edit({ homeFaq }: { homeFaq: HomeFaq }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: "Home FAQ", href: route("home-faq.index") },
        { title: "Edit", href: "#" },
    ];

    const { data, setData, put, processing, errors } = useForm({
        question: homeFaq.question,
        answer: homeFaq.answer,
        is_active: homeFaq.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route("home-faq.update", homeFaq.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Edit FAQ" />

                <div className="space-y-6">
                    <HeadingSmall
                        title="Edit FAQ"
                        description="Modify this FAQ entry"
                    />

                    <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
                        <div>
                            <Label>Question</Label>
                            <Input
                                type="text"
                                value={data.question}
                                onChange={(e) => setData("question", e.target.value)}
                            />
                            {errors.question && (
                                <div className="text-red-600 text-sm mt-1">
                                    {errors.question}
                                </div>
                            )}
                        </div>

                        <div>
                            <Label>Answer</Label>
                            <Textarea
                                value={data.answer}
                                onChange={(e) => setData("answer", e.target.value)}
                                rows={4}
                            />
                            {errors.answer && (
                                <div className="text-red-600 text-sm mt-1">
                                    {errors.answer}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) =>
                                    setData("is_active", e.target.checked)
                                }
                                className="w-5 h-5"
                            />
                            <label className="text-sm font-medium">
                                Active Status
                            </label>
                        </div>
                        {errors.is_active && (
                            <div className="text-red-600 text-sm mt-1">
                                {errors.is_active}
                            </div>
                        )}

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                            >
                                {processing ? "Updating..." : "Update"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
