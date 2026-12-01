from sqlalchemy.orm import Session

from app.models.audit_log import AuditLog


class AuditLogRepository:
    """
    Handles database operations for audit logs.

    Audit logs are append-only records.
    Existing audit records should never be modified
    or deleted by the application.
    """

    @staticmethod
    def create(
        db: Session,
        audit_log: AuditLog,
    ) -> AuditLog:
        """
        Creates a new audit log entry.
        """

        db.add(audit_log)
        db.commit()
        db.refresh(audit_log)

        return audit_log

    @staticmethod
    def get_by_entity(
        db: Session,
        entity_type: str,
        entity_id: str,
    ) -> list[AuditLog]:
        """
        Returns audit history for a specific entity.
        """

        return (
            db.query(AuditLog)
            .filter(
                AuditLog.entity_type == entity_type,
                AuditLog.entity_id == entity_id,
            )
            .order_by(AuditLog.created_at.asc())
            .all()
        )

    @staticmethod
    def get_all(
        db: Session,
    ) -> list[AuditLog]:
        """
        Returns all audit logs ordered from newest
        to oldest.
        """

        return (
            db.query(AuditLog)
            .order_by(AuditLog.created_at.desc())
            .all()
        )