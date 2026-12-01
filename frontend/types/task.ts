export type TaskStatus = "Pending" | "In Progress" | "Completed" | "Cancelled";

export type Task = {
  id: string;
  workflow_id: string;
  title: string;
  description: string;
  department: string;
  priority: string;
  status: TaskStatus | string;
  assigned_to: string | null;
  due_at: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type TaskListResponse = {
  tasks: Task[];
};
