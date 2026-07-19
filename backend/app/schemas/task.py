from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class TaskResponse(BaseModel):
    """
    Response model returned for a task.
    """

    id: str
    workflow_id: str

    title: str
    description: str

    department: str
    priority: str
    status: str

    assigned_to: Optional[str] = None

    due_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None

    created_at: datetime
    updated_at: datetime

    model_config = {
        "from_attributes": True
    }


class TaskStatusUpdate(BaseModel):
    """
    Request body for updating task status.
    """

    status: str = Field(
        ...,
        description="New task status."
    )


class TaskAssignment(BaseModel):
    """
    Request body for assigning a task.
    """

    assigned_to: str = Field(
        ...,
        min_length=1,
        description="User responsible for the task."
    )


class TaskListResponse(BaseModel):
    """
    Wrapper response for task collections.
    """

    tasks: list[TaskResponse]