from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import DateTime, Index, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.database import Base


class AuditLog(Base):
    """
    Stores an immutable history of important actions
    performed within the Handler platform.
    """

    __tablename__ = "audit_logs"

    id: Mapped[str] = mapped_column(
        String,
        primary_key=True,
        default=lambda: str(uuid4()),
    )

    # Entity affected by the action.
    # Examples: email, workflow, task
    entity_type: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    # ID of the affected entity.
    entity_id: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    # Action performed.
    # Examples: created, status_changed, assigned, completed
    action: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    # Previous state/value before the action.
    old_value: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    # New state/value after the action.
    new_value: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    # Explanation for why the action happened.
    reason: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    # Initially all automated actions are performed by the system.
    # Authentication will later allow values such as "user".
    actor_type: Mapped[str] = mapped_column(
        String,
        nullable=False,
        default="system",
    )

    # Will eventually contain the authenticated user's ID.
    actor_id: Mapped[str | None] = mapped_column(
        String,
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )

    __table_args__ = (
        Index(
            "ix_audit_logs_entity",
            "entity_type",
            "entity_id",
        ),
        Index(
            "ix_audit_logs_created_at",
            "created_at",
        ),
    )