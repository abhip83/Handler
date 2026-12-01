import { History } from "lucide-react";
import type { ActivityEvent } from "@/types/dashboard";

type RecentActivityProps = {
  events: ActivityEvent[];
  isLoading: boolean;
  error?: string | null;
};

function RecentActivitySkeleton() {
  return (
    <div className="space-y-4 p-5" aria-label="Recent activity loading">
      {[0, 1, 2].map((item) => (
        <div key={item} className="space-y-2">
          <span className="block h-4 w-2/3 rounded-md bg-slate-200" />
          <span className="block h-3 w-full rounded-md bg-slate-100" />
          <span className="block h-3 w-24 rounded-md bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

export function RecentActivity({
  events,
  isLoading,
  error,
}: RecentActivityProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="text-base font-semibold text-slate-950">
          Recent Activity
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Audit-log events from workflow and task operations.
        </p>
        {error ? (
          <p className="mt-2 text-sm text-amber-700">
            Recent activity could not be loaded.
          </p>
        ) : null}
      </div>

      {isLoading ? (
        <RecentActivitySkeleton />
      ) : events.length === 0 ? (
        <div className="flex min-h-64 flex-col items-center justify-center px-5 py-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500">
            <History className="size-6" aria-hidden="true" />
          </span>
          <h4 className="mt-4 text-sm font-semibold text-slate-950">
            No recent activity
          </h4>
          <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
            Classification, workflow, task, and audit events will populate this
            list when live platform data is available.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-200">
          {events.map((event) => (
            <li key={event.id} className="px-5 py-4">
              <p className="text-sm font-medium text-slate-950">{event.title}</p>
              {event.description ? (
                <p className="mt-1 text-sm text-slate-500">
                  {event.description}
                </p>
              ) : null}
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400">
                <span>{event.timestamp}</span>
                {event.actor ? <span>Actor: {event.actor}</span> : null}
                {event.metadata ? <span>{event.metadata}</span> : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
