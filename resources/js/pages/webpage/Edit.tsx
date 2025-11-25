import { Head, router } from '@inertiajs/react';
import { useState, FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Webpage = {
  id: number;
  title: string;
  href: string;
};

type Props = {
  webpage: Webpage;
};

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Web Pages', href: route('webpage.index') },
  { title: 'Edit', href: '#' },
];

export default function Edit({ webpage }: Props) {
  const [title, setTitle] = useState(webpage.title);
  const [href, setHref] = useState(webpage.href);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    router.put(route('webpage.update', webpage.id), { title, href });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className='p-4'>
        <Head title="Edit Webpage" />
        <div className="space-y-6">
          <HeadingSmall title="Edit Webpage" description="Update webpage information" />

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
              type="submit"
            >
              Update
            </Button>
            
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
