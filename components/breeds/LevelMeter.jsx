import { toLabel } from "../../lib/breedFilters";

const FILLED = { low: 1, moderate: 2, high: 3 };

export default function LevelMeter({ icon: Icon, label, value }) {
  const filled = FILLED[value] ?? 0;

  return (
    <li className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{label}</span>
          <span className="text-muted">{toLabel(value)}</span>
        </div>
        <div className="mt-1.5 flex gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((step) => (
            <span
              key={step}
              className={`h-2 flex-1 rounded-full ${
                step <= filled ? "bg-brand-500" : "bg-ink/10"
              }`}
            />
          ))}
        </div>
      </div>
    </li>
  );
}