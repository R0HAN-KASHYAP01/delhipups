"use client";

import { useState, useTransition } from "react";
import { ChevronDown, Loader2, Mail, MailOpen, Reply, Trash2 } from "lucide-react";
import { useToast } from "./ToastProvider";
import { setMessageRead, deleteMessage } from "../../app/admin/(panel)/messages/actions";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const actionButton =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition disabled:pointer-events-none disabled:opacity-50";

export default function MessageList({ messages, autoMarkRead }) {
  const toast = useToast();
  const [isPending, startTransition] = useTransition();
  const [openId, setOpenId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  function setRead(message, isRead, { silent = false } = {}) {
    setBusyId(message.id);
    startTransition(async () => {
      const result = await setMessageRead(message.id, isRead);
      if (result.ok) {
        if (!silent) {
          toast.success(isRead ? "Marked as read." : "Marked as unread.");
        }
      } else {
        toast.error(result.message);
      }
      setBusyId(null);
    });
  }

  function toggleOpen(message) {
    const opening = openId !== message.id;
    setOpenId(opening ? message.id : null);
    setConfirmId(null);
    // Opening an unread message reads it
    if (opening && autoMarkRead && !message.is_read) {
      setRead(message, true, { silent: true });
    }
  }

  function remove(message) {
    setBusyId(message.id);
    startTransition(async () => {
      const result = await deleteMessage(message.id);
      if (result.ok) {
        toast.success("Message deleted.");
        setOpenId(null);
      } else {
        toast.error(result.message);
      }
      setBusyId(null);
      setConfirmId(null);
    });
  }

  return (
    <ul className="divide-y divide-ink/5 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
      {messages.map((message) => {
        const open = openId === message.id;
        const rowBusy = isPending && busyId === message.id;
        const confirming = confirmId === message.id;
        const replyHref = `mailto:${message.email}?subject=${encodeURIComponent(
          `Re: ${message.subject}`
        )}`;

        return (
          <li key={message.id} className={rowBusy ? "opacity-60" : ""}>
            <h2 className="text-base">
              <button
                type="button"
                onClick={() => toggleOpen(message)}
                aria-expanded={open}
                aria-controls={`message-${message.id}`}
                className="flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-cream"
              >
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    message.is_read ? "bg-transparent" : "bg-brand-500"
                  }`}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-sm ${
                      message.is_read ? "" : "font-semibold"
                    }`}
                  >
                    {message.subject}
                    {!message.is_read && <span className="sr-only"> (unread)</span>}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {message.name} · {message.email}
                  </span>
                </span>
                <span className="hidden shrink-0 text-xs text-muted sm:block">
                  {dateFormat.format(new Date(message.created_at))}
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`shrink-0 text-muted transition ${open ? "rotate-180" : ""}`}
                />
              </button>
            </h2>

            {open && (
              <div id={`message-${message.id}`} className="border-t border-ink/5 bg-cream/40 px-5 py-5">
                <dl className="grid gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-muted">From</dt>
                    <dd className="font-medium">{message.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-muted">Email</dt>
                    <dd className="break-all font-medium">{message.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-muted">Received</dt>
                    <dd className="font-medium">
                      {dateFormat.format(new Date(message.created_at))}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 whitespace-pre-wrap break-words rounded-2xl bg-white p-4 text-sm leading-relaxed ring-1 ring-ink/5">
                  {message.message}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <a
                    href={replyHref}
                    className={`${actionButton} bg-brand-600 text-white hover:bg-brand-700`}
                  >
                    <Reply size={16} aria-hidden="true" />
                    Reply by email
                  </a>

                  <button
                    type="button"
                    onClick={() => setRead(message, !message.is_read)}
                    disabled={isPending}
                    className={`${actionButton} bg-white ring-1 ring-ink/10 hover:bg-brand-50`}
                  >
                    {message.is_read ? (
                      <Mail size={16} aria-hidden="true" />
                    ) : (
                      <MailOpen size={16} aria-hidden="true" />
                    )}
                    {message.is_read ? "Mark as unread" : "Mark as read"}
                  </button>

                  {confirming ? (
                    <span className="ml-auto flex items-center gap-2">
                      <span className="text-sm text-muted">Delete permanently?</span>
                      <button
                        type="button"
                        onClick={() => remove(message)}
                        disabled={isPending}
                        className={`${actionButton} bg-red-600 text-white hover:bg-red-700`}
                      >
                        {rowBusy && (
                          <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                        )}
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        disabled={isPending}
                        className={`${actionButton} hover:bg-white`}
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(message.id)}
                      disabled={isPending}
                      className={`${actionButton} ml-auto text-red-600 hover:bg-red-50`}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}