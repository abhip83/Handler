import {
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Inbox,
  RotateCw,
  SquareX,
  Workflow as WorkflowIcon,
} from "lucide-react";
import { getAuditLogs } from "@/lib/api/audit-logs";
import { getApiErrorMessage } from "@/lib/api/client";
import { getEmails } from "@/lib/api/emails";
import { getTasks } from "@/lib/api/tasks";
import { getWorkflows } from "@/lib/api/workflows";
import type { AuditLog } from "@/types/audit-log";
import type {
  ActivityEvent,
  DashboardData,
  DashboardErrors,
  KpiMetric,
  PriorityTask,
  WorkflowStage,
} from "@/types/dashboard";
import type { Email } from "@/types/email";
import type { Task } from "@/types/task";
import type { Workflow, WorkflowStatus } from "@/types/workflow";

const workflowStatuses: WorkflowStatus[] = [
  "pending",
  "in_progress",
  "completed",
  "cancelled",
];

const workflowStageMeta = {
  pending: {
    label: "Pending",
    icon: Clock3,
  },
  in_progress: {
    label: "In Progress",
    icon: RotateCw,
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
  },
  cancelled: {
    label: "Cancelled",
    icon: SquareX,
  },
} satisfies Record<WorkflowStatus, Pick<WorkflowStage, "label" | "icon">>;

function formatDateTime(value: string | null) {
  if (!value) {
    return "No due time";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function formatAction(action: string) {
  return action
    .split("_")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getPriorityRank(priority: string) {
  const normalized = priority.toLowerCase();

  if (normalized === "high") {
    return 0;
  }

  if (normalized === "medium") {
    return 1;
  }

  if (normalized === "low") {
    return 2;
  }

  return 3;
}

function isActiveWorkflow(workflow: Workflow) {
  return workflow.status !== "completed" && workflow.status !== "cancelled";
}

function isPendingTask(task: Task) {
  return task.status === "Pending";
}

function isCompletedTask(task: Task) {
  return task.status === "Completed";
}

function isVisiblePriorityTask(task: Task) {
  return task.status !== "Completed" && task.status !== "Cancelled";
}

export function buildKpiMetrics(
  emails: Email[] | null,
  workflows: Workflow[] | null,
  tasks: Task[] | null,
  errors: DashboardErrors,
  isLoading: boolean,
): KpiMetric[] {
  const state = isLoading ? "loading" : "empty";

  return [
    {
      title: "Total Emails",
      value: errors.emails ? null : emails?.length ?? null,
      state,
      icon: Inbox,
    },
    {
      title: "Active Workflows",
      value: errors.workflows
        ? null
        : workflows?.filter(isActiveWorkflow).length ?? null,
      state,
      icon: WorkflowIcon,
    },
    {
      title: "Pending Tasks",
      value: errors.tasks ? null : tasks?.filter(isPendingTask).length ?? null,
      state,
      icon: Clock3,
    },
    {
      title: "Completed Tasks",
      value: errors.tasks ? null : tasks?.filter(isCompletedTask).length ?? null,
      state,
      icon: ClipboardCheck,
    },
  ];
}

export function buildWorkflowStages(
  workflows: Workflow[] | null,
  hasError: boolean,
  isLoading: boolean,
): WorkflowStage[] {
  const state = isLoading ? "loading" : "empty";

  return workflowStatuses.map((status) => ({
    ...workflowStageMeta[status],
    count: hasError
      ? null
      : workflows?.filter((workflow) => workflow.status === status).length ??
        null,
    state,
  }));
}

export function buildRecentActivity(
  auditLogs: AuditLog[] | null,
): ActivityEvent[] {
  return [...(auditLogs ?? [])]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .map((event) => ({
      id: event.id,
      title: `${formatAction(event.action)} ${event.entity_type}`,
      description: event.reason ?? undefined,
      timestamp: formatDateTime(event.created_at),
      actor: event.actor_id ?? event.actor_type,
      metadata:
        event.old_value || event.new_value
          ? [event.old_value, event.new_value].filter(Boolean).join(" -> ")
          : undefined,
    }));
}

export function buildPriorityTasks(tasks: Task[] | null): PriorityTask[] {
  return [...(tasks ?? [])]
    .filter(isVisiblePriorityTask)
    .sort((a, b) => {
      const priorityDifference =
        getPriorityRank(a.priority) - getPriorityRank(b.priority);

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      const aDue = a.due_at ? new Date(a.due_at).getTime() : Number.MAX_VALUE;
      const bDue = b.due_at ? new Date(b.due_at).getTime() : Number.MAX_VALUE;

      return aDue - bDue;
    })
    .map((task) => ({
      id: task.id,
      title: task.title,
      department: task.department,
      priority: task.priority,
      status: task.status,
      dueTime: formatDateTime(task.due_at),
    }));
}

async function settle<T>(request: Promise<T>) {
  try {
    return {
      data: await request,
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: getApiErrorMessage(error),
    };
  }
}

export async function getDashboardData(): Promise<DashboardData> {
  const [emails, workflows, tasks, auditLogs] = await Promise.all([
    settle(getEmails()),
    settle(getWorkflows()),
    settle(getTasks()),
    settle(getAuditLogs()),
  ]);

  const errors: DashboardErrors = {
    emails: emails.error,
    workflows: workflows.error,
    tasks: tasks.error,
    auditLogs: auditLogs.error,
  };

  return {
    emails: emails.data,
    workflows: workflows.data,
    tasks: tasks.data?.tasks ?? null,
    auditLogs: auditLogs.data,
    errors,
  };
}
