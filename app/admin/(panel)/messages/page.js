import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  MESSAGES_PAGE_SIZE,
  getAdminMessages,
  getUnreadCount,
  parseMessageParams,
} from "../../../../lib/adminMessages";
import MessageList from "../../../../components/admin/MessageList";
import MarkAllReadButton from "../../../../components/admin/MarkAllReadButton";

export const metadata = { title: "Messages" };

const TABS = [
  { value: "", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "read", label: "Read" },
];

function hrefFor(status, page = 1) {
  const search = new URLSearchParams();
  if (status) search.set("status", status);
  if (page > 1) search.set("page", String(page));
  const qs = search.toString();
  return qs ? `/admin/messages?${qs}` : "/admin/messages";
}

const pagerClasses =
  "inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-ink/10 transition hover:bg-brand-50";

export default async function AdminMessagesPage({ searchParams }) {
  const params = parseMessageParams(await searchParams);

  const [{ messages, total, page, error }, unreadCount] = await Promise.all([
    getAdminMessages(params),
    getUnreadCount(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / MESSAGES_PAGE_SIZE));

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">Messages</h1>
          <p className="mt-1 text-sm text-muted">
            Messages sent from the Contact page
            {unreadCount !== null && ` · ${unreadCount} unread`}
          </p>
        </div>
        {unreadCount > 0 && <MarkAllReadButton />}
      </div>

      <nav aria-label="Filter messages" className="mt-6 flex gap-2">
        {TABS.map((tab) => {
          const active = params.status === tab.value;
          return (
            <Link
              key={tab.label}
              href={hrefFor(tab.value)}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-brand-600 text-white"
                  : "bg-white ring-1 ring-ink/10 hover:bg-brand-50"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6">
        {error ? (
          <p role="alert" className="rounded-2xl bg-brand-50 px-5 py-4 text-sm text-brand-700">
            Could not load messages. Please refresh the page.
          </p>
        ) : messages.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-14 text-center shadow-sm ring-1 ring-ink/5">
            <p className="font-display text-xl font-semibold">
              {params.status === "unread"
                ? "No unread messages"
                : params.status === "read"
                  ? "No read messages"
                  : "No messages yet"}
            </p>
            <p className="mt-1 text-sm text-muted">
              New messages from the Contact page appear here.
            </p>
          </div>
        ) : (
          <MessageList messages={messages} autoMarkRead={params.status !== "unread"} />
        )}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between">
          {page > 1 ? (
            <Link href={hrefFor(params.status, page - 1)} className={pagerClasses}>
              <ChevronLeft size={16} aria-hidden="true" /> Previous
            </Link>
          ) : (
            <span />
          )}
          <p className="text-sm text-muted">
            Page {page} of {totalPages}
          </p>
          {page < totalPages ? (
            <Link href={hrefFor(params.status, page + 1)} className={pagerClasses}>
              Next <ChevronRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}