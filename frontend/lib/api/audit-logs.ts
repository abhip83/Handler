import { apiGet } from "@/lib/api/client";
import type { AuditLog } from "@/types/audit-log";

export function getAuditLogs() {
  return apiGet<AuditLog[]>("/api/v1/audit-logs");
}
