export type WorkflowStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "cancelled";

export type Workflow = {
  id: string;
  email_id: string;
  status: WorkflowStatus;
  assigned_to: string | null;
  started_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};
