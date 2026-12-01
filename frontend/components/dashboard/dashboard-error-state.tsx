import { AlertTriangle } from "lucide-react";

type DashboardErrorStateProps = {
  errors: string[];
  onRefresh: () => void;
};

export function DashboardErrorState({
  errors,
  onRefresh,
}: DashboardErrorStateProps) {
  if (errors.length === 0) {
    return null;
  }

  return (
    <section
      className="rounded-lg border border-amber-200 bg-amber-50 px-5 py-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <AlertTriangle
            className="mt-0.5 size-5 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-sm font-semibold text-amber-950">
              Some dashboard data could not be loaded
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-amber-800">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex h-9 items-center justify-center rounded-md border border-amber-300 bg-white px-3 text-sm font-medium text-amber-900 hover:bg-amber-100"
        >
          Refresh
        </button>
      </div>
    </section>
  );
}
