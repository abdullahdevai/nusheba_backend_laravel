
import React from "react";
import { useForm, router } from "@inertiajs/react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Mail, Eye, Plus, ArrowLeft, Pencil } from "lucide-react";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Contact Message', href: route('contact.index') },
  { title: 'Create', 
    href: route('contact.create') },
];

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    email: "",
    message: "",
  });

  function submit(e: any) {
    e.preventDefault();
    post(route("contact.store"));
  }

  return (
     <AppLayout breadcrumbs={breadcrumbs}>
       <div className="min-w-full mx-auto py-10 space-y-6">
      <Button variant="ghost" onClick={() => history.back()}>
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Create Contact Message</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Name</label>
              <Input value={data.name} onChange={(e) => setData("name", e.target.value)} />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            <div>
              <label className="text-sm font-medium">Email</label>
              <Input type="email" value={data.email} onChange={(e) => setData("email", e.target.value)} />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <div>
              <label className="text-sm font-medium">Message</label>
              <Textarea value={data.message} onChange={(e) => setData("message", e.target.value)} />
              {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}
            </div>

            <Button type="submit" disabled={processing}> Submit </Button>
          </form>
        </CardContent>
      </Card>
    </div>
     </AppLayout>
   
  );
}