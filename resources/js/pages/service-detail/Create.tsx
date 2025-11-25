import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

interface Service {
    id: number;
    title: string;
}

interface Props {
    services: Service[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Service Details', href: route('service-detail.index') },
    { title: 'Create', href: '#' },
];

export default function Create({ services }: Props) {
    const { data, setData, post, errors, processing } = useForm({
        service_id: '',
        title: '',
        lists: [''],
        price_amount: '',
        price_text: '',
        price_full_text: '',
        caption: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('service-detail.store'));
    };

    const updateList = (value: string, index: number) => {
        const updated = [...data.lists];
        updated[index] = value;
        setData('lists', updated);
    };

    const addListItem = () => {
        setData('lists', [...data.lists, '']);
    };

    const removeListItem = (index: number) => {
        setData('lists', data.lists.filter((_, i) => i !== index));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Service Detail" />

            <div className="p-4 space-y-6">
                <HeadingSmall title="Create Entry" description="Add a new service detail" />

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Service */}
                    <div>
                        <Label>Service</Label>
                        <select
                            value={data.service_id}
                            onChange={(e) => setData('service_id', e.target.value)}
                            className="w-full border p-2 rounded dark:bg-gray-800"
                        >
                            <option value="">Select Service</option>
                            {services.map((s) => (
                                <option value={s.id} key={s.id}>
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
                        {errors.title && <div className="text-red-600 text-sm">{errors.title}</div>}
                    </div>

                    {/* Lists */}
                    <div>
                        <Label>List Items</Label>

                        {data.lists.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2 mb-2">
                                <Input
                                    value={item}
                                    onChange={(e) => updateList(e.target.value, index)}

                                />
                                {index > 0 && (
                                    <Button
                                        type="button"
                                        onClick={() => removeListItem(index)}
                                    >
                                        Remove
                                    </Button>
                                )}
                            </div>
                        ))}

                        <Button
                            type="button"
                            onClick={addListItem}
                        >
                            Add Item
                        </Button>

                        {errors.lists && <div className="text-red-600">{errors.lists}</div>}
                    </div>

                    {/* Price Fields */}
                    <div>
                        <Label>Price Amount</Label>
                        <Input
                            type="number"
                            value={data.price_amount}
                            onChange={(e) => setData('price_amount', e.target.value)}
                        />
                        {errors.price_amount && (
                            <div className="text-red-600 text-sm">{errors.price_amount}</div>
                        )}
                    </div>

                    <div>
                        <Label>Price Text</Label>
                        <Input
                            value={data.price_text}
                            onChange={(e) => setData('price_text', e.target.value)}

                        />
                        {errors.price_text && (
                            <div className="text-red-600 text-sm">{errors.price_text}</div>
                        )}
                    </div>

                    <div>
                        <Label >Full Price Text</Label>
                        <Input
                            value={data.price_full_text}
                            onChange={(e) => setData('price_full_text', e.target.value)}

                        />
                        {errors.price_full_text && (
                            <div className="text-red-600 text-sm">{errors.price_full_text}</div>
                        )}
                    </div>

                    {/* Caption */}
                    <div>
                        <Label>Caption</Label>
                        <Textarea
                            value={data.caption}
                            rows={3}
                            onChange={(e) => setData('caption', e.target.value)}

                        />
                        {errors.caption && (
                            <div className="text-red-600 text-sm">{errors.caption}</div>
                        )}
                    </div>

                    {/* Active */}
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            checked={data.is_active}
                            onCheckedChange={(value) => setData('is_active', value === true)}
                        />
                        <Label>Active</Label>
                    </div>


                    {/* Submit */}

                    <Button
                        type="submit"
                        disabled={processing}

                    >
                        {processing ? 'Saving...' : 'Save'}
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}
