import React, { useState } from "react";
import { router, Link } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import ReplyModal from "@/components/ReplyModal";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from '@/types';
import { route } from '../../../../vendor/tightenco/ziggy/src/js/index';
import { Search } from "lucide-react";


const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Contact Message', href: route('contact.index') },
];

export default function Index({ messages, current }: any) {
  const [openReply, setOpenReply] = useState(false);
  const [search, setSearch] = useState("");

  const filteredMessages = messages.filter((item: any) => {
    const term = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(term) ||
      item.email?.toLowerCase().includes(term) ||
      item.phone?.toLowerCase().includes(term) ||
      item.message.toLowerCase().includes(term)
    );
  });

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="p-4">
        <div className="rounded-xl border p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Inbox</h1>

            <div className="flex items-center gap-2">
              <Button>
                <Link href="/contact-message/create">
                  Add Message
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={route('contact.index')}>All Contacts</Link>
              </Button>


              <Button variant="outline">
                Unread
                <span className="ml-2 bg-black text-white rounded-full px-2 py-0.5 text-xs">
                  {messages.filter((m: any) => !m.is_read).length}
                </span>
              </Button>

            </div>
          </div>

          <div className="flex gap-4">
            {/* LEFT PANEL */}
            <div className="w-1/2 border-r pr-3">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />

                <Input
                  placeholder="Search contact"
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>


              <div className="space-y-3">
                {filteredMessages.map((item: any) => (

                  <Card
                    key={item.id}
                    className={cn(
                      "p-4 cursor-pointer transition",
                      current?.id === item.id ? "bg-gray-100" : "hover:bg-gray-50"
                    )}
                    onClick={() =>
                      router.get(`/contact-message/${item.id}`, {}, { preserveScroll: true })
                    }
                  >
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-gray-500 line-clamp-1">
                      {item.message}
                    </div>

                    <div className="text-xs text-gray-400 mt-1">
                      {new Date(item.created_at).toLocaleString("en-US", {
                        weekday: "long",
                        hour: "2-digit",
                        minute: "2-digit",
                        month: "short",
                        day: "2-digit",
                        year: "2-digit",
                      })}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="w-1/2 pl-3">
              {current ? (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <Button
                      variant="ghost"
                      className="border p-3 "
                      onClick={() =>
                        router.delete(`/contact-message/${current.id}`)
                      }
                    >
                      Delete
                    </Button>

                    <div className="flex items-center gap-2">
                      <Button variant="ghost" onClick={() => setOpenReply(true)}>
                        Reply
                      </Button>

                      <Button
                        variant="outline"
                        onClick={() =>
                          router.put(`/contact-message/${current.id}/unread`)
                        }
                      >
                        Mark as unread
                      </Button>
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div className="flex items-start gap-3 mb-6">
                    <Avatar>
                      <AvatarFallback>
                        {current.name
                          .split(" ")
                          .map((p: string) => p[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <div className="font-semibold text-lg">
                        {current.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        Reply-To: {current.email}
                      </div>
                      {current.phone && (
                        <div className="text-sm text-gray-600">
                          Phone: {current.phone}
                        </div>
                      )}
                    </div>

                    <div className="ml-auto text-sm text-gray-400">
                      {new Date(current.created_at).toLocaleString("en-US", {
                        weekday: "long",
                        hour: "2-digit",
                        minute: "2-digit",
                        month: "short",
                        day: "2-digit",
                        year: "2-digit",
                      })}
                    </div>
                  </div>

                  {/* Message Content */}
                  <div>
                    <h2 className="font-semibold mb-2">Message</h2>
                    <p className="text-gray-700 whitespace-pre-wrap">
                      {current.message}
                    </p>
                  </div>

                  {/* Reply Modal */}
                  <ReplyModal
                    open={openReply}
                    onClose={() => setOpenReply(false)}
                    contact={current}
                  />
                </>
              ) : (
                <div className="text-center text-gray-400 mt-20">
                  Select a message to view details
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>

  );
}
