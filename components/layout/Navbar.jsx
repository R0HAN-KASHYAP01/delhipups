"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Search } from "lucide-react";
import Logo from "./Logo";
import Container from "../ui/Container";
import Button from "../ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/dogs", label: "Dogs" },
  { href: "/cats", label: "Cats" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  function handleSearch(event) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    closeAll();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-ink/5 bg-cream/85 backdrop-blur"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeAll();
      }}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-brand-100 text-brand-700"
                    : "text-ink/80 hover:bg-brand-50 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Search breeds"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((open) => !open);
              setMenuOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-brand-50"
          >
            <Search size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              setMenuOpen((open) => !open);
              setSearchOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-brand-50 lg:hidden"
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Search bar */}
      <AnimatePresence initial={false}>
        {searchOpen && (
          <motion.div
            key="search"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-ink/5"
          >
            <Container className="py-3">
              <form onSubmit={handleSearch} role="search" className="flex gap-2">
                <label htmlFor="site-search" className="sr-only">
                  Search breeds
                </label>
                <input
                  id="site-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search breeds, e.g. Labrador"
                  autoFocus
                  className="h-11 flex-1 rounded-full border border-ink/10 bg-white px-5 text-sm outline-none focus:border-brand-500"
                />
                <Button type="submit" size="sm">
                  Search
                </Button>
              </form>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            key="menu"
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-ink/5 lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeAll}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                      active
                        ? "bg-brand-100 text-brand-700"
                        : "text-ink/80 hover:bg-brand-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}