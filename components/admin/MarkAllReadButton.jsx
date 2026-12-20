"use client";

import { useTransition } from "react";
import { CheckCheck, Loader2 } from "lucide-react";
import { useToast } from "./ToastProvider";
import { markAllMessagesRead } from "../../app/admin/(panel)/messages/actions";
import Button from "../ui/Button";

export default function MarkAllReadButton() {
  const toast = useToast();
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      const result = await markAllMessagesRead();
      if (result.ok) toast.success("All messages marked as read.");
      else toast.error(result.message);
    });
  }

  return (
    <Button variant="secondary" size="sm" onClick={handleClick} disabled={isPending}>
      {isPending ? (
        <Loader2 size={14} className="animate-spin" aria-hidden="true" />
      ) : (
        <CheckCheck size={14} aria-hidden="true" />
      )}
      Mark all as read
    </Button>
  );
}