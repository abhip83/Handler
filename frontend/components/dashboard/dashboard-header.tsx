import { BrainCircuit } from "lucide-react";

type DashboardHeaderProps = {
  onRefresh: () => void;
  isRefreshing: boolean;
};

export function DashboardHeader({
  onRefresh,
  isRefreshing,
}: DashboardHeaderProps) {
  return (
    <section className="flex flex-col gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-slate-500">Dashboard</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">
          Operations Overview
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
          Handler AI is your AI-powered logistics operations control center for
          monitoring inbound work, workflow execution, task queues, and audit
          visibility.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
        <span className="flex size-10 items-center justify-center rounded-md bg-slate-900 text-white">
          <BrainCircuit className="size-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-950">
            AI operations layer
          </p>
          <p className="text-xs text-slate-500">
            Classification and workflow intelligence ready for live data
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 lg:self-start"
      >
        {isRefreshing ? "Refreshing" : "Refresh"}
      </button>
    </section>
  );
}
