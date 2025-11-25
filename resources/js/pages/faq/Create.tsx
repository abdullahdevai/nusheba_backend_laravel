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
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";


const breadcrumbs: BreadcrumbItem[] = [
    { title: 'FAQ', href: route('faq.index') },
    { title: 'Create', href: '#' },
];

export default function Create({ services }: { services: any[] }) {
    const { data, setData, post, processing, errors } = useForm({
        service_id: '',
        question: '',
        answer: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('faq.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Create FAQ" />
                <div className="space-y-6">
                    <HeadingSmall
                        title="Create FAQ"
                        description="Add a new FAQ to your service"
                    />

                    <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
                        <div>
                            <Label>Service</Label>
                            <Select
                                value={data.service_id}
                                onValueChange={(value) => setData("service_id", value)}
                            >
                                <SelectTrigger>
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

                            {errors.service_id && <div className="text-red-600 text-sm mt-1">{errors.service_id}</div>}
                        </div>

                        <div>
                            <Label>Question</Label>
                            <Input
                                type="text"
                                value={data.question}
                                onChange={(e) => setData('question', e.target.value)}
                            />
                            {errors.question && <div className="text-red-600 text-sm mt-1">{errors.question}</div>}
                        </div>

                        <div>
                            <Label >Answer</Label>
                            <Textarea
                                value={data.answer}
                                onChange={(e) => setData('answer', e.target.value)}

                                rows={4}
                            />
                            {errors.answer && <div className="text-red-600 text-sm mt-1">{errors.answer}</div>}
                        </div>

                        <div>
                            <Label>Active</Label>
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={() => setData("is_active", !data.is_active)}
                                className="px-2 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />

                        </div>
                        <Button
                            type="submit"
                            disabled={processing}
                        >
                            {processing ? 'Saving...' : 'Save'}
                        </Button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
