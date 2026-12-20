import Link from "next/link";
import { Dog, Cat, Images, Mail, ArrowRight, Plus } from "lucide-react";
import { getDashboardData } from "../../../lib/adminDashboard";
import StatCard from "../../../components/admin/StatCard";
import Button from "../../../components/ui/Button";

export const metadata = { title: "Dashboard" };

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function formatDate(value) {
  return dateFormat.format(new Date(value));
}

function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-ink/5 text-muted",
    good: "bg-sage-100 text-sage-700",
    brand: "bg-brand-50 text-brand-700",
  };
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export default async function AdminDashboardPage() {
  const { counts, recentBreeds, recentMessages } = await getDashboardData();

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            A quick look at your breed library and inbox.
          </p>
        </div>
        <Button href="/admin/breeds/new" size="sm">
          <Plus size={16} aria-hidden="true" />
          Add breed
        </Button>
      </div>

      <section
        aria-label="Totals"
        className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Dog breeds"
          value={counts.dogs}
          hint={
            counts.dogsPublished !== null
              ? `${counts.dogsPublished} published`
              : undefined
          }
          icon={Dog}
          href="/admin/breeds?type=dog"
        />
        <StatCard
          label="Cat breeds"
          value={counts.cats}
          hint={
            counts.catsPublished !== null
              ? `${counts.catsPublished} published`
              : undefined
          }
          icon={Cat}
          href="/admin/breeds?type=cat"
        />
        <StatCard label="Images" value={counts.images} hint="In the gallery" icon={Images} />
        <StatCard
          label="Unread messages"
          value={counts.unreadMessages}
          hint={
            counts.totalMessages !== null
              ? `${counts.totalMessages} in total`
              : undefined
          }
          icon={Mail}
          href="/admin/messages"
        />
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section
          aria-labelledby="recent-breeds"
          className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5"
        >
          <div className="flex items-center justify-between">
            <h2 id="recent-breeds" className="font-display text-xl font-semibold">
              Recently added breeds
            </h2>
            <Link
              href="/admin/breeds"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View all <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {recentBreeds.length === 0 ? (
            <p className="mt-6 text-sm text-muted">No breeds yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-ink/5">
              {recentBreeds.map((breed) => {
                const TypeIcon = breed.animal_type === "cat" ? Cat : Dog;
                return (
                  <li key={breed.id}>
                    <Link
                      href={`/admin/breeds/${breed.id}/edit`}
                      className="flex items-center gap-3 rounded-xl py-3 transition hover:bg-cream"
                    >
                      <TypeIcon
                        size={18}
                        className="shrink-0 text-muted"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {breed.name}
                        </p>
                        <p className="text-xs text-muted">
                          Added {formatDate(breed.created_at)}
                        </p>
                      </div>
                      {breed.is_featured && <Badge tone="brand">Featured</Badge>}
                      <Badge tone={breed.is_published ? "good" : "neutral"}>
                        {breed.is_published ? "Published" : "Draft"}
                      </Badge>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section
          aria-labelledby="recent-messages"
          className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5"
        >
          <div className="flex items-center justify-between">
            <h2
              id="recent-messages"
              className="font-display text-xl font-semibold"
            >
              Recent messages
            </h2>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              View all <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <p className="mt-6 text-sm text-muted">No messages yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-ink/5">
              {recentMessages.map((message) => (
                <li key={message.id}>
                  <Link
                    href="/admin/messages"
                    className="flex items-center gap-3 rounded-xl py-3 transition hover:bg-cream"
                  >
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        message.is_read ? "bg-transparent" : "bg-brand-500"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm ${
                          message.is_read ? "" : "font-semibold"
                        }`}
                      >
                        {message.subject}
                      </p>
                      <p className="truncate text-xs text-muted">
                        {message.name} · {formatDate(message.created_at)}
                      </p>
                    </div>
                    {!message.is_read && (
                      <span className="sr-only">Unread</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}