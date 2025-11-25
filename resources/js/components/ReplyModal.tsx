import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from "@inertiajs/react";

export default function ReplyModal({ open, onClose, contact }: any) {
  const { data, setData, post, processing } = useForm({
    reply: contact?.reply ?? "",
  });

  function submit() {
    post(`/contact-message/${contact.id}/reply`, {
      onSuccess: onClose,
    });
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reply to {contact.name}</DialogTitle>
        </DialogHeader>

        <Textarea
          rows={6}
          value={data.reply}
          onChange={(e) => setData("reply", e.target.value)}
        />

        <Button className="mt-4 w-full" onClick={submit} disabled={processing}>
          Send Reply
        </Button>
      </DialogContent>
    </Dialog>
  );
}
