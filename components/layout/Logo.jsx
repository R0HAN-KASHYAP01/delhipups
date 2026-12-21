import Link from "next/link";
import DogMark from "./DogMark";

export default function Logo({ className = "" }) {
  return (
    <Link
      href="/"
      aria-label="DelhiPups home"
      className={`relative inline-flex items-center py-1 pl-10 pr-1 ${className}`}
    >
      {/* Dog face sitting just behind the start of the name */}
      <DogMark className="pointer-events-none absolute left-0 top-1/2 h-11 w-11 -translate-y-1/2" />

      <span className="relative font-display text-xl font-semibold tracking-tight">
        Delhi<span className="text-brand-600">Pups</span>
      </span>
    </Link>
  );
}