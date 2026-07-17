from app.models.task import Task
from app.repositories.task_repository import TaskRepository


class TaskService:

    def __init__(self, db):
        self.db = db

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
            status="Pending",
        )

        return TaskRepository.create(
            self.db,
            task,
        )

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

        return TaskRepository.update_status(
            self.db,
            task,
            status,
        )

    def assign_task(
        self,
        task_id: str,
        assigned_to: str,
    ):

        task = self.get_by_id(task_id)

        if task is None:
            return None

        return TaskRepository.assign(
            self.db,
            task,
            assigned_to,
        )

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