import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface Service {
    id: number;
    key: string;
    title: string;
    lists: string[] | null;
    price_text: string;
    price_amount: number;
    link: string | null;
    is_active: boolean;
}

const breadcrumbs = (id: number): BreadcrumbItem[] => [
    { title: 'Services', href: route('service.index') },
    { title: `Edit`, href: route('service.edit', id) },
];

export default function Edit({ services }: { services: Service }) {
    const { data, setData, put, processing, errors } = useForm({
        key: services.key,
        title: services.title,
        lists: services.lists ?? [''],
        price_text: services.price_text,
        price_amount: services.price_amount,
        link: services.link ?? '',
        is_active: services.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('service.update', services.id));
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
        <AppLayout breadcrumbs={breadcrumbs(services.id)}>
            <Head title="Edit Service" />

            <div className="p-4 space-y-6">
                <HeadingSmall
                    title="Edit Service"
                    description="Update service information"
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
                        <Label className="block mb-1">Price Amount</Label>
                        <Input
                            type="number"
                            value={data.price_amount}
                            onChange={(e) => setData('price_amount', Number(e.target.value))}                            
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
                            {processing ? 'Updating...' : 'Update'}
                        </Button>
             
                </form>
            </div>
        </AppLayout>
    );
}
