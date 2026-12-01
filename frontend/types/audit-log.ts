export type AuditLog = {
  id: string;
  entity_type: string;
  entity_id: string;
  action: string;
  old_value: string | null;
  new_value: string | null;
  reason: string | null;
  actor_type: string;
  actor_id: string | null;
  created_at: string;
};
