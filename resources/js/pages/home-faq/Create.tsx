import { Head, useForm } from "@inertiajs/react";
import AppLayout from "@/layouts/app-layout";
import HeadingSmall from "@/components/heading-small";
import { type BreadcrumbItem } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';


export default function Create() {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: "Home FAQ", href: route("home-faq.index") },
        { title: "Create", href: "#" },
    ];

    const { data, setData, post, processing, errors } = useForm({
        question: "",
        answer: "",
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route("home-faq.store"));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Create Home FAQ" />

                <div className="space-y-6">
                    <HeadingSmall
                        title="Create FAQ"
                        description="Add a new home FAQ entry"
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
                            <Label className="block text-sm font-medium">Answer</Label>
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

                        <div className="flex items-center space-x-2">
                            <Checkbox
                                checked={data.is_active}
                                onCheckedChange={(value) => setData('is_active', value === true)}
                            />
                            <Label>Active</Label>
                        </div>
                        {errors.is_active && (
                            <div className="text-red-600 text-sm mt-1">
                                {errors.is_active}
                            </div>
                        )}
                        <Button
                            type="submit"
                            disabled={processing}
                        >
                            {processing ? "Saving..." : "Save"}
                        </Button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
