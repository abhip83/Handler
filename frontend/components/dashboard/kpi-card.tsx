import type { KpiMetric } from "@/types/dashboard";

type KpiCardProps = {
  metric: KpiMetric;
};

function MetricPlaceholder({ state }: { state: KpiMetric["state"] }) {
  if (state === "loading") {
    return (
      <div className="space-y-2" aria-label="Metric loading">
        <span className="block h-8 w-20 rounded-md bg-slate-200" />
        <span className="block h-3 w-28 rounded-md bg-slate-100" />
      </div>
    );
  }

  return (
    <div>
      <span className="text-2xl font-semibold text-slate-400">--</span>
      <p className="mt-1 text-xs text-slate-500">Data unavailable</p>
    </div>
  );
}

export function KpiCard({ metric }: KpiCardProps) {
  const Icon = metric.icon;

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-600">{metric.title}</p>
          <div className="mt-4">
            {metric.value === null ? (
              <MetricPlaceholder state={metric.state} />
            ) : (
              <p className="text-3xl font-semibold text-slate-950">
                {metric.value}
              </p>
            )}
          </div>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

export function KpiCardGrid({ metrics }: { metrics: KpiMetric[] }) {
  return (
    <section
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Key performance indicators"
    >
      {metrics.map((metric) => (
        <KpiCard key={metric.title} metric={metric} />
      ))}
    </section>
  );
}
