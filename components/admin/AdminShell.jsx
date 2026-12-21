"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PawPrint,
  Mail,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { signOut } from "../../app/admin/actions";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/breeds", label: "Breeds", icon: PawPrint },
  { href: "/admin/messages", label: "Messages", icon: Mail },
];

function isActive(pathname, href) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function SidebarContent({ email, pathname, onNavigate }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-6 py-6">
        <p className="font-display text-2xl font-semibold text-brand-600">
          DelhiPups
        </p>
        <p className="text-xs uppercase tracking-wide text-muted">Admin</p>
      </div>

      <nav aria-label="Admin" className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink hover:bg-cream"
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          );
        })}

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-cream"
        >
          <ExternalLink size={18} aria-hidden="true" />
          View site
        </Link>
      </nav>

      <div className="border-t border-ink/10 p-4">
        <p className="truncate text-xs text-muted" title={email}>
          {email}
        </p>
        <form action={signOut} className="mt-3">
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-cream"
          >
            <LogOut size={18} aria-hidden="true" />
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminShell({ email, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-ink/10 bg-white lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent email={email} pathname={pathname} />
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-ink/10 bg-white px-4 py-3 lg:hidden">
        <p className="font-display text-xl font-semibold text-brand-600">
          DelhiPups <span className="text-xs text-muted">Admin</span>
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin menu"
          aria-expanded={open}
          className="rounded-full p-2 hover:bg-cream"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close admin menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/40"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85%] bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close admin menu"
              className="absolute right-3 top-3 rounded-full p-2 hover:bg-cream"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <SidebarContent
              email={email}
              pathname={pathname}
              onNavigate={() => setOpen(false)}
            />
          </div>
        </div>
      )}

      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">{children}</main>
    </div>
  );
}