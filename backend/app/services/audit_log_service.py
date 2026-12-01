from sqlalchemy.orm import Session

from app.models.audit_log import AuditLog
from app.repositories.audit_log_repository import AuditLogRepository


class AuditLogService:
    """
    Handles business logic for audit logging.

    The service creates immutable audit records for
    important system and user actions.
    """

    def __init__(self, db: Session):
        self.db = db

    def log(
        self,
        entity_type: str,
        entity_id: str,
        action: str,
        old_value: str | None = None,
        new_value: str | None = None,
        reason: str | None = None,
        actor_type: str = "system",
        actor_id: str | None = None,
    ) -> AuditLog:
        """
        Creates an audit log entry.
        """

        audit_log = AuditLog(
            entity_type=entity_type,
            entity_id=entity_id,
            action=action,
            old_value=old_value,
            new_value=new_value,
            reason=reason,
            actor_type=actor_type,
            actor_id=actor_id,
        )

        return AuditLogRepository.create(
            self.db,
            audit_log,
        )

    def get_by_entity(
        self,
        entity_type: str,
        entity_id: str,
    ) -> list[AuditLog]:
        """
        Returns the audit history for an entity.
        """

        return AuditLogRepository.get_by_entity(
            self.db,
            entity_type,
            entity_id,
        )

    def get_all(self) -> list[AuditLog]:
        """
        Returns all audit logs.
        """

        return AuditLogRepository.get_all(
            self.db,
        )