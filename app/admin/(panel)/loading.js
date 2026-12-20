export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse" aria-busy="true">
      <div className="h-9 w-48 rounded-xl bg-ink/10" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-32 rounded-3xl bg-ink/5" />
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="h-72 rounded-3xl bg-ink/5" />
        <div className="h-72 rounded-3xl bg-ink/5" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}