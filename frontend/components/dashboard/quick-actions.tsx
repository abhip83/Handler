import Link from "next/link";
import { ArrowRight, ClipboardCheck, Inbox, Workflow } from "lucide-react";

const actions = [
  {
    title: "Review Emails",
    description: "Open the inbound logistics email workspace.",
    href: "/emails",
    icon: Inbox,
  },
  {
    title: "Manage Workflows",
    description: "Inspect workflow execution and orchestration states.",
    href: "/workflows",
    icon: Workflow,
  },
  {
    title: "Open Tasks",
    description: "View operational task queues and ownership.",
    href: "/tasks",
    icon: ClipboardCheck,
  },
];

export function QuickActions() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="text-base font-semibold text-slate-950">
          Quick Navigation
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Move into the core operations workspaces.
        </p>
      </div>
      <div className="grid gap-3 p-5 lg:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="group flex min-h-28 items-start justify-between gap-4 rounded-md border border-slate-200 p-4 hover:border-slate-300 hover:bg-slate-50"
            >
              <div className="flex min-w-0 gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-slate-900 text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-slate-950">
                    {action.title}
                  </h4>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    {action.description}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="mt-1 size-4 shrink-0 text-slate-400 group-hover:text-slate-700"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
