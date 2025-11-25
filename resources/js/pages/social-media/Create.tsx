import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from '@/components/ui/button';


const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Social Media', href: route('social-media.index') },
    { title: 'Create', href: '#' },
];

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        icon: null as File | null,
        link: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('social-media.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Create Social Media" />

                <div className="space-y-6">
                    <HeadingSmall
                        title="Create Social Media"
                        description="Add a new social media link"
                    />

                    <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
                        <div>
                            <Label>Title</Label>
                            <Input
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}                          
                            />
                            {errors.title && <div className="text-red-600 text-sm mt-1">{errors.title}</div>}
                        </div>

                        <div>
                            <Label>Icon</Label>
                            <Input
                                type="file"
                                onChange={(e) => setData('icon', e.target.files?.[0] || null)}                             
                            />
                            {errors.icon && <div className="text-red-600 text-sm mt-1">{errors.icon}</div>}
                        </div>

                        <div>
                            <Label>Link</Label>
                            <Input
                                type="url"
                                value={data.link}
                                onChange={(e) => setData('link', e.target.value)}
                            />
                            {errors.link && <div className="text-red-600 text-sm mt-1">{errors.link}</div>}
                        </div>

                        <div className="flex items-center space-x-2">
                            <input
                                id="is_active"
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) => setData('is_active', e.target.checked)}
                                className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                            />
                            <label htmlFor="is_active" className="text-sm font-medium">
                                Active
                            </label>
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
