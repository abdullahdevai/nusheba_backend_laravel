import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Owner Info', href: route('ownerInfo.index') },
  { title: 'Create', href: '#' },
];

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    title: '',
    speech: '',
    avatar: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('ownerInfo.store'));
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="p-4">
        <Head title="Create Owner Info" />

        <div className="space-y-6">
          <HeadingSmall
            title="Create Owner Info"
            description="Add website owner details"
          />

          <form
            onSubmit={handleSubmit}
            className="space-y-4 min-w-full"
            encType="multipart/form-data"
          >
            <div>
              <Label>Name</Label>
              <Input
                type="text"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
              />
              {errors.name && (
                <div className="text-red-600 text-sm mt-1">{errors.name}</div>
              )}
            </div>

            <div>
              <Label >Title</Label>
              <Input
                type="text"
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
              />
              {errors.title && (
                <div className="text-red-600 text-sm mt-1">{errors.title}</div>
              )}
            </div>

            <div>
              <Label >Speech</Label>
              <Textarea
                value={data.speech}
                onChange={(e) => setData('speech', e.target.value)}
                rows={4}

              />
              {errors.speech && (
                <div className="text-red-600 text-sm mt-1">{errors.speech}</div>
              )}
            </div>
            <div>
              <Label >Avatar</Label>
              <Input
                type="file"
                onChange={(e) =>
                  setData('avatar', e.target.files?.[0] || null)
                }
              />
              {errors.avatar && (
                <div className="text-red-600 text-sm mt-1">{errors.avatar}</div>
              )}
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
