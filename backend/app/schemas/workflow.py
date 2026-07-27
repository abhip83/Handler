from datetime import datetime

from pydantic import BaseModel

from app.core.enums import WorkflowStatus


class WorkflowStatusUpdate(BaseModel):
    status: WorkflowStatus


class WorkflowResponse(BaseModel):
    id: str
    email_id: str

    status: WorkflowStatus

    assigned_to: str | None = None

    started_at: datetime | None = None
    completed_at: datetime | None = None

    created_at: datetime
    updated_at: datetime

    model_config = {
        "from_attributes": True
    }