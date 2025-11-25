import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from '@/components/ui/button';

interface Props {
    socialMedia: {
        id: number;
        title: string;
        icon?: string;
        link: string;
        is_active: boolean;
    };
}

export default function Edit({ socialMedia }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Social Media', href: route('social-media.index') },
        { title: 'Edit', href: '#' },
    ];

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: socialMedia.title || '',
        icon: null as File | null,
        link: socialMedia.link || '',
        is_active: socialMedia.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('social-media.update', socialMedia.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title={`Edit: ${socialMedia.title}`} />

                <div className="space-y-6">
                    <HeadingSmall
                        title="Edit Social Media"
                        description="Update this social media entry"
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
                            <Label>Current Icon</Label>
                            {socialMedia.icon ? (
                                <img
                                    src={`/storage/${socialMedia.icon}`}
                                    alt={socialMedia.title}
                                    className="w-14 h-14 border rounded-lg object-cover mt-1"
                                />
                            ) : (
                                <div className="text-gray-400 mt-1">No icon uploaded</div>
                            )}
                        </div>

                        <div>
                            <Label>Change Icon</Label>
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
                                {processing ? 'Updating...' : 'Update'}
                            </Button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
