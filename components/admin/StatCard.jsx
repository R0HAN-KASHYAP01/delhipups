import Link from "next/link";

export default function StatCard({ label, value, hint, icon: Icon, href }) {
  const content = (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted">{label}</p>
        {Icon && (
          <span className="rounded-full bg-brand-50 p-2 text-brand-600">
            <Icon size={18} aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-4xl font-semibold">
        {value ?? "—"}
      </p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </>
  );

  const classes =
    "block rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 transition";

  return href ? (
    <Link href={href} className={`${classes} hover:-translate-y-0.5 hover:shadow-md`}>
      {content}
    </Link>
  ) : (
    <div className={classes}>{content}</div>
  );
}