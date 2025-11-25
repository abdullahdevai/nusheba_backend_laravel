import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface WebsiteData {
    id: number;
    name: string;
    tagline: string;
    phones: string[];
    emails: string[];
    address: string;
    caution?: string;
    map_url?: string;
    logo?: string | null;
    url: string;
}

export default function Edit({ websiteData }: { websiteData: WebsiteData }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Website Data', href: route('website-data.index') },
        { title: 'Edit', href: '#' },
    ];

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: websiteData.name || '',
        tagline: websiteData.tagline || '',
        phones: websiteData.phones || [''],
        emails: websiteData.emails || [''],
        address: websiteData.address || '',
        caution: websiteData.caution || '',
        map_url: websiteData.map_url || '',
        logo: null as File | null,
        url: websiteData.url || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('website-data.update', websiteData.id));
    };

    const addField = (key: 'phones' | 'emails') => setData(key, [...data[key], '']);
    const removeField = (key: 'phones' | 'emails', index: number) =>
        setData(
            key,
            data[key].filter((_, i) => i !== index)
        );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <Head title="Edit Website Data" />
                <HeadingSmall title="Edit Website Data" description="Modify existing website info" />

                <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6 mt-6">
                    <div>
                        <Label>Name</Label>
                        <Input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}                      
                        />
                        {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
                    </div>

                    <div>
                        <Label>Tagline</Label>
                        <Input
                            type="text"
                            value={data.tagline}
                            onChange={(e) => setData('tagline', e.target.value)}                           
                        />
                        {errors.tagline && <p className="text-red-600 text-sm">{errors.tagline}</p>}
                    </div>

                    {/* Phones */}
                    <div>
                        <Label>Phone Numbers</Label>
                        {data.phones.map((phone, i) => (
                            <div key={i} className="flex space-x-2 mb-2">
                                <Input
                                    type="text"
                                    value={phone}
                                    onChange={(e) => {
                                        const updated = [...data.phones];
                                        updated[i] = e.target.value;
                                        setData('phones', updated);
                                    }}                                  
                                />
                                {i > 0 && (
                                    <Button                                       
                                        onClick={() => removeField('phones', i)}
                                    >
                                        Remove
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button onClick={() => addField('phones')}
                        >
                            + Add Phone
                        </Button>
                        {errors.phones && <p className="text-red-600 text-sm">{errors.phones}</p>}
                    </div>

                    {/* Emails */}
                    <div>
                        <Label>Emails</Label>
                        {data.emails.map((email, i) => (
                            <div key={i} className="flex space-x-2 mb-2">
                                <Input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        const updated = [...data.emails];
                                        updated[i] = e.target.value;
                                        setData('emails', updated);
                                    }}                                 
                                />
                                {i > 0 && (
                                    <Button
                                        
                                        onClick={() => removeField('emails', i)}                                      
                                    >
                                        Remove
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button onClick={() => addField('emails')}>
                            + Add Email
                        </Button>
                        {errors.emails && <p className="text-red-600 text-sm">{errors.emails}</p>}
                    </div>

                    <div>
                        <Label>Address</Label>
                        <Textarea
                            value={data.address}
                            onChange={(e) => setData('address', e.target.value)}
                            rows={3}
                        />
                        {errors.address && <p className="text-red-600 text-sm">{errors.address}</p>}
                    </div>

                    <div>
                        <Label>Caution</Label>
                        <Textarea
                            value={data.caution}
                            onChange={(e) => setData('caution', e.target.value)}                     
                            rows={2}
                        />
                    </div>

                    <div>
                        <Label>Map URL</Label>
                        <Input
                            type="url"
                            value={data.map_url}
                            onChange={(e) => setData('map_url', e.target.value)}                       
                        />
                    </div>

                    <div>
                        <Label>Logo</Label>
                        {websiteData.logo && (
                            <div className="mb-2">
                                <img
                                    src={`/storage/${websiteData.logo}`}
                                    alt="Current Logo"
                                    className="h-20 w-auto rounded-lg border border-gray-300 dark:border-gray-700"
                                />
                            </div>
                        )}
                        <Input
                            type="file"
                            onChange={(e) => setData('logo', e.target.files?.[0] || null)}                          
                        />
                        {errors.logo && <p className="text-red-600 text-sm">{errors.logo}</p>}
                    </div>

                    <div>
                        <Label>Website URL</Label>
                        <Input
                            type="url"
                            value={data.url}
                            onChange={(e) => setData('url', e.target.value)}
                        />
                        {errors.url && <p className="text-red-600 text-sm">{errors.url}</p>}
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
