import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Service {
    id: number;
    title: string;
}

interface ServiceDetails {
    id: number;
    service_id: number;
    title: string;
    lists: string[];
    price_amount: number | null;
    price_text: string | null;
    price_full_text: string | null;
    caption: string | null;
    is_active: boolean;
}

interface Props {
    serviceDetails: ServiceDetails;
    services: Service[];
}

const breadcrumbs = (id: number): BreadcrumbItem[] => [
    { title: 'Service Details', href: route('service-detail.index') },
    { title: `Edit`, href: route('service-detail.edit', {serviceDetails: id}) },
];

export default function Edit({ serviceDetails, services }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        service_id: serviceDetails.service_id,
        title: serviceDetails.title,
        lists: serviceDetails.lists ?? [''],
        price_amount: serviceDetails.price_amount ?? '',
        price_text: serviceDetails.price_text ?? '',
        price_full_text: serviceDetails.price_full_text ?? '',
        caption: serviceDetails.caption ?? '',
        is_active: serviceDetails.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('service-detail.update', { serviceDetails: serviceDetails.id }));
    };

    const updateList = (value: string, index: number) => {
        const updated = [...data.lists];
        updated[index] = value;
        setData('lists', updated);
    };

    const addListItem = () => setData('lists', [...data.lists, '']);
    const removeListItem = (index: number) =>
        setData('lists', data.lists.filter((_, i) => i !== index));

    return (
        <AppLayout breadcrumbs={breadcrumbs(serviceDetails.id)}>
            <Head title="Edit Service Detail" />

            <div className="p-4 space-y-6">
                <HeadingSmall
                    title="Edit Entry"
                    description="Update service detail information"
                />

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Service Dropdown */}
                    <div>
                        <Label>Service</Label>
                        <select
                            value={data.service_id}
                            onChange={(e) => setData('service_id', Number(e.target.value))}
                            className="w-full border p-2 rounded dark:bg-gray-800"
                        >
                            {services.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.title}
                                </option>
                            ))}
                        </select>
                        {errors.service_id && (
                            <div className="text-red-600 text-sm">{errors.service_id}</div>
                        )}
                    </div>

                    {/* Title */}
                    <div>
                        <Label>Title</Label>
                        <Input
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}                
                        />
                        {errors.title && (
                            <div className="text-red-600 text-sm">{errors.title}</div>
                        )}
                    </div>

                    {/* List Items */}
                    <div>
                        <Label>List Items</Label>

                        {data.lists.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2 mb-2">
                                <Input
                                    value={item}
                                    onChange={(e) => updateList(e.target.value, index)}                         
                                />
                                {index > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => removeListItem(index)}
                                        className="text-red-600"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}

                        <Button
                            type="button"
                            onClick={addListItem}                        
                        >
                            Add Item
                        </Button>

                        {errors.lists && (
                            <div className="text-red-600 text-sm">{errors.lists}</div>
                        )}
                    </div>

                    {/* Price Fields */}
                    <div>
                        <label className="block mb-1">Price Amount</label>
                        <input
                            type="number"
                            value={data.price_amount}
                            onChange={(e) => setData('price_amount', e.target.value)}
                            className="w-full border p-2 rounded dark:bg-gray-800"
                        />
                        {errors.price_amount && (
                            <div className="text-red-600 text-sm">{errors.price_amount}</div>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1">Price Text</label>
                        <input
                            value={data.price_text}
                            onChange={(e) => setData('price_text', e.target.value)}
                            className="w-full border p-2 rounded dark:bg-gray-800"
                        />
                        {errors.price_text && (
                            <div className="text-red-600 text-sm">{errors.price_text}</div>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1">Full Price Text</label>
                        <input
                            value={data.price_full_text}
                            onChange={(e) => setData('price_full_text', e.target.value)}
                            className="w-full border p-2 rounded dark:bg-gray-800"
                        />
                        {errors.price_full_text && (
                            <div className="text-red-600 text-sm">{errors.price_full_text}</div>
                        )}
                    </div>

                    {/* Caption */}
                    <div>
                        <label className="block mb-1">Caption</label>
                        <textarea
                            value={data.caption}
                            rows={3}
                            onChange={(e) => setData('caption', e.target.value)}
                            className="w-full border p-2 rounded dark:bg-gray-800"
                        />
                        {errors.caption && (
                            <div className="text-red-600 text-sm">{errors.caption}</div>
                        )}
                    </div>

                    {/* Active */}
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={data.is_active}
                            onChange={(e) => setData('is_active', e.target.checked)}
                        />
                        <label>Active</label>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-4 py-2 bg-indigo-600 text-white rounded"
                        >
                            {processing ? 'Updating...' : 'Update'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
