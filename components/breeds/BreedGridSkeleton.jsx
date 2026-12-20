import Skeleton from "../ui/Skeleton";

export default function BreedGridSkeleton({ count = 8 }) {
  return (
    <div
      role="status"
      aria-label="Loading breeds"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5"
        >
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <div className="flex gap-2 pt-2">
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
          </div>
        </div>
      ))}
      <span className="sr-only">Loading breeds…</span>
    </div>
  );
}