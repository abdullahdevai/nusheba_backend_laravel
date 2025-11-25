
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

export default function Edit({ contact }: { contact: any }) {
  const { data, setData, put, processing, errors } = useForm({
    name: contact.name,
    email: contact.email,
    message: contact.message,
  });

  function submit(e: any) {
    e.preventDefault();
    put(`/contact-message/${contact.id}`);
  }

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-6">
      <Button variant="ghost" onClick={() => history.back()}>
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Edit Contact Message</CardTitle>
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

            <Button type="submit" disabled={processing}> Update </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
