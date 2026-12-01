import { apiGet } from "@/lib/api/client";
import type { Workflow } from "@/types/workflow";

export function getWorkflows() {
  return apiGet<Workflow[]>("/api/v1/workflows/");
}
