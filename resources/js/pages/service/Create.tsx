import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Services', href: route('service.index') },
    { title: 'Create', href: '#' },
];

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        key: '',
        title: '',
        lists: [''],
        price_text: '',
        price_amount: '',
        link: '',
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('service.store'));
    };

    const updateList = (value: string, index: number) => {
        const updated = [...data.lists];
        updated[index] = value;
        setData('lists', updated);
    };

    const addListItem = () => setData('lists', [...data.lists, '']);
    const removeListItem = (index: number) =>
        setData(
            'lists',
            data.lists.filter((_, i) => i !== index),
        );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Service" />

            <div className="p-4 space-y-6">
                <HeadingSmall
                    title="Create Service"
                    description="Add a new service"
                />

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label>Key</Label>
                        <Input
                            value={data.key}
                            onChange={(e) => setData('key', e.target.value)}

                        />
                        {errors.key && <div className="text-red-600 text-sm">{errors.key}</div>}
                    </div>

                    <div>
                        <Label>Title</Label>
                        <Input
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}

                        />
                        {errors.title && <div className="text-red-600 text-sm">{errors.title}</div>}
                    </div>

                    <div>
                        <Label >List Items</Label>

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

                        {errors.lists && <div className="text-red-600 text-sm">{errors.lists}</div>}
                    </div>

                    <div>
                        <Label>Price Text</Label>
                        <Input
                            value={data.price_text}
                            onChange={(e) => setData('price_text', e.target.value)}
                        />
                        {errors.price_text && <div className="text-red-600 text-sm">{errors.price_text}</div>}
                    </div>

                    <div>
                        <Label>Price Amount</Label>
                        <Input
                            type="number"
                            value={data.price_amount}
                            onChange={(e) => setData('price_amount', e.target.value)}
                        />
                        {errors.price_amount && <div className="text-red-600 text-sm">{errors.price_amount}</div>}
                    </div>

                    <div>
                        <Label>Link</Label>
                        <Input
                            value={data.link}
                            onChange={(e) => setData('link', e.target.value)}
                        />
                        {errors.link && <div className="text-red-600 text-sm">{errors.link}</div>}
                    </div>                   
                    <div>
                            <Label>Active</Label>
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) => setData("is_active", e.target.checked)}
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
        </AppLayout>
    );
}
