import { apiGet } from "@/lib/api/client";
import type { Email } from "@/types/email";

export function getEmails() {
  return apiGet<Email[]>("/api/v1/emails/");
}
