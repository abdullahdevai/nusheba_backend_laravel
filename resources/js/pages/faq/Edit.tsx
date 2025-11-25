import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { BreadcrumbItem } from '@/types';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'FAQ', href: route('faq.index') },
    { title: 'Edit', href: '#' },
];

export default function Edit({
    faq,
    services,
}: {
    faq: any;
    services: any[];
}) {
    const { data, setData, put, processing, errors } = useForm({
        service_id: faq.service_id,
        question: faq.question,
        answer: faq.answer,
        is_active: faq.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('faq.update', faq.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Edit FAQ" />

                <div className="space-y-6">
                    <HeadingSmall
                        title="Edit FAQ"
                        description="Update the selected FAQ entry"
                    />

                    <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
                        {/* Service */}
                        <div>
                            <Label >Service</Label>
                            <Select
                                value={data.service_id?.toString()}
                                onValueChange={(value) => setData("service_id", value)}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select a service" />
                                </SelectTrigger>

                                <SelectContent>
                                    {services.map((service) => (
                                        <SelectItem key={service.id} value={service.id.toString()}>
                                            {service.title}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.service_id && (
                                <div className="text-red-600 text-sm mt-1">
                                    {errors.service_id}
                                </div>
                            )}
                        </div>

                        {/* Question */}
                        <div>
                            <Label className="block text-sm font-medium">Question</Label>
                            <Input
                                type="text"
                                value={data.question}
                                onChange={(e) => setData('question', e.target.value)}

                            />
                            {errors.question && (
                                <div className="text-red-600 text-sm mt-1">
                                    {errors.question}
                                </div>
                            )}
                        </div>

                        {/* Answer */}
                        <div>
                            <Label>Answer</Label>
                            <Textarea
                                value={data.answer}
                                onChange={(e) => setData('answer', e.target.value)}

                                rows={5}
                            />
                            {errors.answer && (
                                <div className="text-red-600 text-sm mt-1">
                                    {errors.answer}
                                </div>
                            )}
                        </div>

                        {/* Active */}
                        <div className="flex items-center space-x-2">
                            <Input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={() =>
                                    setData('is_active', !data.is_active)
                                }
                                className="h-4 w-4"
                            />
                            <Label >Active</Label>
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                disabled={processing}
                            >
                                {processing ? 'Updating...' : 'Update'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
