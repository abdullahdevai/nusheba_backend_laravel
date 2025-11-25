import { Head, router } from '@inertiajs/react';
import { useState, FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Web Pages', href: route('webpage.index') },
    { title: 'Create', href: '#' },
];
export default function Create() {
  const [title, setTitle] = useState('');
  const [href, setHref] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.post('/webpage', { title, href });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className='p-4'>
        <Head title="Create Webpage" />
        <div className="space-y-6">
          <HeadingSmall title="Create Webpage" description="Add a new webpage" />

          <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Href</label>
              <Input
                type="text"
                value={href}
                onChange={(e) => setHref(e.target.value)}
                required
              />
            </div>
          
            <Button
            type='submit'
            >
              Create
            </Button>
          </form>
        </div>
      </div>
     
    </AppLayout>
  );
}
