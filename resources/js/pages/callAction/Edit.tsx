import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from '@/components/ui/button';
interface CallAction {
    id: number;
    title: string;
    details: string;
    phone: string;
    email: string;
}

interface Props {
    callAction: CallAction;
}

export default function Edit({ callAction }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Call To Action', href: route('callAction.index') },
        { title: `Edit: ${callAction.title}`, href: '#' },
    ];

    const { data, setData, put, processing, errors } = useForm({
        title: callAction.title || '',
        details: callAction.details || '',
        phone: callAction.phone || '',
        email: callAction.email || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('callAction.update', callAction.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
           <div className='p-4'>
             <Head title={`Edit ${callAction.title}`} />

                <div className="space-y-6">
                    <HeadingSmall
                        title={`Edit: ${callAction.title}`}
                        description="Update the existing call to action details"
                    />

                    <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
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
                            <Label>Details</Label>
                            <Textarea
                                value={data.details}
                                onChange={(e) => setData('details', e.target.value)}                              
                                rows={4}
                            />
                            {errors.details && <div className="text-red-600 text-sm mt-1">{errors.details}</div>}
                        </div>

                        <div>
                            <Label>Phone</Label>
                            <Input
                                type="text"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}                           
                            />
                            {errors.phone && <div className="text-red-600 text-sm mt-1">{errors.phone}</div>}
                        </div>

                        <div>
                            <Label>Email</Label>
                            <Input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}                           
                            />
                            {errors.email && <div className="text-red-600 text-sm mt-1">{errors.email}</div>}
                        </div>

        
                            <Button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 border bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                            >
                                {processing ? 'Updating...' : 'Update'}
                            </Button>
                    </form>
                </div>
           </div>
            
        </AppLayout>
    );
}
