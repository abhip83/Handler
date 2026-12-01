import type { WorkflowStage } from "@/types/dashboard";

type WorkflowOverviewProps = {
  stages: WorkflowStage[];
  error?: string | null;
};

export function WorkflowOverview({ stages, error }: WorkflowOverviewProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="text-base font-semibold text-slate-950">
          Workflow Overview
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Execution states prepared for workflow engine data.
        </p>
        {error ? (
          <p className="mt-2 text-sm text-amber-700">
            Workflow data could not be loaded.
          </p>
        ) : null}
      </div>

      <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 xl:grid-cols-4">
        {stages.map((stage) => {
          const Icon = stage.icon;

          return (
            <div key={stage.label} className="p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-600">
                  {stage.label}
                </p>
                <span className="flex size-9 items-center justify-center rounded-md bg-slate-50 text-slate-600">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4">
                {stage.count === null ? (
                  <div className="space-y-2" aria-label={`${stage.label} count pending`}>
                    <span className="block h-7 w-16 rounded-md bg-slate-200" />
                    <span className="text-xs text-slate-500">
                      {error ? "Data unavailable" : "Awaiting workflow data"}
                    </span>
                  </div>
                ) : (
                  <p className="text-2xl font-semibold text-slate-950">
                    {stage.count}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
