"use client";

import { usePathname } from "next/navigation";

// Shows the public Navbar and Footer everywhere except inside /admin,
// where the admin area provides its own layout.
export default function SiteChrome({ navbar, footer, children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  return (
    <>
      {!isAdmin && navbar}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {!isAdmin && footer}
    </>
  );
}