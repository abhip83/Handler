from fastapi import HTTPException

from app.core.enums import TaskStatus
from app.core.state_machine import TaskStateMachine
from app.models.task import Task
from app.repositories.task_repository import TaskRepository
from app.services.audit_log_service import AuditLogService


class TaskService:
    """
    Handles task business logic.
    """

    def __init__(self, db):
        self.db = db
        self.audit_log_service = AuditLogService(db)

    def create_task(
        self,
        workflow_id: str,
        title: str,
        department: str,
        priority: str = "Medium",
        description: str | None = None,
    ):
        task = Task(
            workflow_id=workflow_id,
            title=title,
            description=description,
            department=department,
            priority=priority,
            status=TaskStatus.PENDING.value,
        )

        task = TaskRepository.create(
            self.db,
            task,
        )

        self.audit_log_service.log(
            entity_type="task",
            entity_id=task.id,
            action="task_created",
            old_value=None,
            new_value=TaskStatus.PENDING.value,
            reason="Task created for workflow.",
        )

        return task

    def create_tasks(
        self,
        tasks: list[Task],
    ):
        return TaskRepository.create_many(
            self.db,
            tasks,
        )

    def get_all(self):
        return TaskRepository.get_all(
            self.db,
        )

    def get_by_id(
        self,
        task_id: str,
    ):
        return TaskRepository.get_by_id(
            self.db,
            task_id,
        )

    def get_by_workflow(
        self,
        workflow_id: str,
    ):
        return TaskRepository.get_by_workflow_id(
            self.db,
            workflow_id,
        )

    def update_status(
        self,
        task_id: str,
        status: str,
    ):
        task = self.get_by_id(task_id)

        if task is None:
            return None

        try:
            current_status = TaskStatus(task.status)
            new_status = TaskStatus(status)
        except ValueError:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid task status: '{status}'.",
            )

        if not TaskStateMachine.can_transition(
            current_status,
            new_status,
        ):
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Invalid task transition "
                    f"from '{current_status.value}' "
                    f"to '{new_status.value}'."
                ),
            )

        updated_task = TaskRepository.update_status(
            self.db,
            task,
            new_status.value,
        )

        self.audit_log_service.log(
            entity_type="task",
            entity_id=task.id,
            action="status_changed",
            old_value=current_status.value,
            new_value=new_status.value,
            reason="Task status transitioned.",
        )

        return updated_task

    def assign_task(
        self,
        task_id: str,
        assigned_to: str,
    ):
        task = self.get_by_id(task_id)

        if task is None:
            return None

        old_assignee = task.assigned_to

        updated_task = TaskRepository.assign(
            self.db,
            task,
            assigned_to,
        )

        self.audit_log_service.log(
            entity_type="task",
            entity_id=task.id,
            action="task_assigned",
            old_value=old_assignee,
            new_value=assigned_to,
            reason="Task assigned to a user or team.",
        )

        return updated_task

    def delete_task(
        self,
        task_id: str,
    ):
        task = self.get_by_id(task_id)

        if task is None:
            return False

        TaskRepository.delete(
            self.db,
            task,
        )

        return True