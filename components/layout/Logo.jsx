import Link from "next/link";
import { PawPrint } from "lucide-react";

export default function Logo({ className = "" }) {
  return (
    <Link
      href="/"
      aria-label="Breedwise home"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
        <PawPrint size={20} aria-hidden="true" />
      </span>
      <span className="font-display text-xl font-semibold tracking-tight">
        Breedwise
      </span>
    </Link>
  );
}