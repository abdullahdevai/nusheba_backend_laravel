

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



export default function Show({ contact }: { contact: any }) {
  return (
    <div className="max-w-3xl mx-auto py-10 space-y-6">
      <Button variant="ghost" onClick={() => history.back()}>
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Message Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p><strong>Name:</strong> {contact.name}</p>
          <p><strong>Email:</strong> {contact.email}</p>
          <p><strong>Message:</strong></p>
          <p className="p-3 bg-muted rounded">{contact.message}</p>

          <div className="flex gap-3">
            <Button
              onClick={() => router.put(`/contact-message/${contact.id}/read`)}
            >
              Mark Read
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.put(`/contact-message/${contact.id}/unread`)}
            >
              Mark Unread
            </Button>
            <Button
              variant="outline"
              onClick={() => router.get(`/contact-message/${contact.id}/edit`)}
            >
              <Pencil className="w-4 h-4 mr-2" /> Edit
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}