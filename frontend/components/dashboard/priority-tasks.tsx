import { ClipboardList } from "lucide-react";
import type { PriorityTask } from "@/types/dashboard";

type PriorityTasksProps = {
  tasks: PriorityTask[];
  isLoading: boolean;
  error?: string | null;
};

function PriorityTasksSkeleton() {
  return (
    <div className="space-y-3 p-5" aria-label="Priority tasks loading">
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="grid gap-3 rounded-md border border-slate-100 p-4 sm:grid-cols-5"
        >
          <span className="h-4 rounded-md bg-slate-200 sm:col-span-2" />
          <span className="h-4 rounded-md bg-slate-100" />
          <span className="h-4 rounded-md bg-slate-100" />
          <span className="h-4 rounded-md bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

export function PriorityTasks({
  tasks,
  isLoading,
  error,
}: PriorityTasksProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="text-base font-semibold text-slate-950">
          Priority Tasks
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Pending and active task records from the task engine.
        </p>
        {error ? (
          <p className="mt-2 text-sm text-amber-700">
            Priority tasks could not be loaded.
          </p>
        ) : null}
      </div>

      {isLoading ? (
        <PriorityTasksSkeleton />
      ) : tasks.length === 0 ? (
        <div className="flex min-h-64 flex-col items-center justify-center px-5 py-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500">
            <ClipboardList className="size-6" aria-hidden="true" />
          </span>
          <h4 className="mt-4 text-sm font-semibold text-slate-950">
            No priority tasks
          </h4>
          <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
            High-priority operations tasks will appear here when the task engine
            is connected to the dashboard.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-3">Task</th>
                <th scope="col" className="px-5 py-3">Department</th>
                <th scope="col" className="px-5 py-3">Priority</th>
                <th scope="col" className="px-5 py-3">Status</th>
                <th scope="col" className="px-5 py-3">Due</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td className="px-5 py-4 font-medium text-slate-950">
                    {task.title}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {task.department}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {task.priority}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{task.status}</td>
                  <td className="px-5 py-4 text-slate-600">{task.dueTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
