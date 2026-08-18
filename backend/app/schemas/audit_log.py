from datetime import datetime

from pydantic import BaseModel


class AuditLogResponse(BaseModel):
    id: str

    entity_type: str
    entity_id: str
    action: str

    old_value: str | None = None
    new_value: str | None = None
    reason: str | None = None

    actor_type: str
    actor_id: str | None = None

    created_at: datetime

    model_config = {
        "from_attributes": True
    }
