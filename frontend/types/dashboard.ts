import type { LucideIcon } from "lucide-react";
import type { AuditLog } from "@/types/audit-log";
import type { Email } from "@/types/email";
import type { Task } from "@/types/task";
import type { Workflow } from "@/types/workflow";

export type MetricState = "loading" | "empty";

export type KpiMetric = {
  title: string;
  value: number | null;
  state: MetricState;
  icon: LucideIcon;
};

export type WorkflowStage = {
  label: string;
  count: number | null;
  state: MetricState;
  icon: LucideIcon;
};

export type ActivityEvent = {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
  actor?: string;
  metadata?: string;
};

export type PriorityTask = {
  id: string;
  title: string;
  department: string;
  priority: string;
  status: string;
  dueTime: string;
};

export type DashboardErrors = {
  emails?: string | null;
  workflows?: string | null;
  tasks?: string | null;
  auditLogs?: string | null;
};

export type DashboardData = {
  emails: Email[] | null;
  workflows: Workflow[] | null;
  tasks: Task[] | null;
  auditLogs: AuditLog[] | null;
  errors: DashboardErrors;
};
