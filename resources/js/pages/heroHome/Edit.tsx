import { Head, router } from '@inertiajs/react';
import { useState, FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';


type HeroHome = {
  id: number;
  title: string;
  description?: string;
  image?: string;
};

type Props = {
  heroHome: HeroHome;
};

export default function Edit({ heroHome }: Props) {
  const [title, setTitle] = useState(heroHome.title);
  const [description, setDescription] = useState(heroHome.description || '');
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    if (image) formData.append('image', image);
    formData.append('_method', 'PUT');

    router.post(`/heroHome/${heroHome.id}`, formData);
  };

  return (
    <AppLayout>
      <div className='p-4'>
        <Head title="Edit Hero Home" />
        <div className="space-y-6">
          <HeadingSmall title="Edit Hero Home" description="Update the Hero Home" />

          <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
            <div>
              <Label className="block text-sm font-medium mb-1">Title</Label>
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
              {heroHome.image && (
                <img
                  src={`/storage/${heroHome.image}`}
                  alt={heroHome.title}
                  className="w-32 h-32 object-cover rounded mb-2"
                />
              )}
              <Input
                type="file"
                onChange={(e) => e.target.files && setImage(e.target.files[0])}  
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
