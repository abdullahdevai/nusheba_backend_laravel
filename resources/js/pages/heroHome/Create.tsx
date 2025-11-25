import { Head, router } from '@inertiajs/react';
import { useState, FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';


export default function Create() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    if (image) formData.append('image', image);

    router.post('/heroHome', formData);
  };

  return (
    <AppLayout>
      <div className='p-4'>
        <Head title="Create Hero Home" />
        <div className="space-y-6">
          <HeadingSmall title="Create Hero Home" description="Add a new Hero Home" />

          <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
            <div>
              <Label>Title</Label>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <Label>Image</Label>
              <Input
                type="file"
                onChange={(e) => e.target.files && setImage(e.target.files[0])}
               
              />
            </div>

            <Button
              type="submit"
            >
              Create
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
