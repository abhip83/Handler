import { apiGet } from "@/lib/api/client";
import type { TaskListResponse } from "@/types/task";

export function getTasks() {
  return apiGet<TaskListResponse>("/api/v1/tasks");
}
