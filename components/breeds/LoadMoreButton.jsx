"use client";

import Link, { useLinkStatus } from "next/link";
import { Loader2 } from "lucide-react";

function Label() {
  const { pending } = useLinkStatus();

  return pending ? (
    <>
      <Loader2 size={18} aria-hidden="true" className="animate-spin" />
      Loading…
    </>
  ) : (
    "Load more breeds"
  );
}

export default function LoadMoreButton({ href }) {
  return (
    <Link
      href={href}
      scroll={false}
      prefetch={false}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-medium ring-1 ring-ink/10 transition hover:bg-brand-50"
    >
      <Label />
    </Link>
  );
}