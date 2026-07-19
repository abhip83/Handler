from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.schemas.task import (
    TaskAssignment,
    TaskListResponse,
    TaskResponse,
    TaskStatusUpdate,
)
from app.services.task_service import TaskService

router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"],
)


@router.get(
    "",
    response_model=TaskListResponse,
)
def get_all_tasks(
    db: Session = Depends(get_db),
):
    service = TaskService(db)
    tasks = service.get_all()

    return TaskListResponse(tasks=tasks)


@router.get(
    "/{task_id}",
    response_model=TaskResponse,
)
def get_task(
    task_id: str,
    db: Session = Depends(get_db),
):
    service = TaskService(db)

    task = service.get_by_id(task_id)

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return task


@router.get(
    "/workflow/{workflow_id}",
    response_model=TaskListResponse,
)
def get_workflow_tasks(
    workflow_id: str,
    db: Session = Depends(get_db),
):
    service = TaskService(db)

    tasks = service.get_by_workflow(workflow_id)

    return TaskListResponse(tasks=tasks)


@router.patch(
    "/{task_id}/status",
    response_model=TaskResponse,
)
def update_task_status(
    task_id: str,
    request: TaskStatusUpdate,
    db: Session = Depends(get_db),
):
    service = TaskService(db)

    task = service.update_status(
        task_id,
        request.status,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return task


@router.patch(
    "/{task_id}/assign",
    response_model=TaskResponse,
)
def assign_task(
    task_id: str,
    request: TaskAssignment,
    db: Session = Depends(get_db),
):
    service = TaskService(db)

    task = service.assign_task(
        task_id,
        request.assigned_to,
    )

    if task is None:
        raise HTTPException(
            status_code=404,
            detail="Task not found",
        )

    return task