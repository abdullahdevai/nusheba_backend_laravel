import { Head, router } from '@inertiajs/react';
import { useState, FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {Input} from '@/components/ui/input';

type OwnerInfo = {
  id: number;
  name: string;
  title: string;
  speech?: string;
  avatar?: string;
};

type Props = {
  ownerInfo: OwnerInfo;
};

export default function Edit({ ownerInfo }: Props) {
  const [name, setName] = useState(ownerInfo.name);
  const [title, setTitle] = useState(ownerInfo.title);
  const [speech, setSpeech] = useState(ownerInfo.speech || '');
  const [avatar, setAvatar] = useState<File | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('title', title);
    formData.append('speech', speech);
    if (avatar) formData.append('avatar', avatar);
    formData.append('_method', 'PUT');

    router.post(`/ownerInfo/${ownerInfo.id}`, formData);
  };

  return (
    <AppLayout>
      <div className='p-4'>
        <Head title="Edit Owner Info" />
        <div className="space-y-6">
          <HeadingSmall title="Edit Owner Info" description="Update owner information" />

          <form onSubmit={handleSubmit} className="space-y-4 min-w-full">
            <div>
              <Label>Name</Label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
              <Label>Speech</Label>
              <Textarea
                value={speech}
                onChange={(e) => setSpeech(e.target.value)}
              />
            </div>

            <div>
              <Label>Avatar</Label>
              {ownerInfo.avatar && (
                <img
                  src={`/storage/${ownerInfo.avatar}`}
                  alt={ownerInfo.name}
                  className="w-32 h-32 object-cover rounded mb-2"
                />
              )}
              <Input
                type="file"
                onChange={(e) => e.target.files && setAvatar(e.target.files[0])}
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
