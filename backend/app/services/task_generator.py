from app.core.task_templates import TASK_TEMPLATES
from app.models.task import Task
from app.repositories.task_repository import TaskRepository


class TaskGenerator:

    def __init__(self, db):
        self.db = db

    def generate(
        self,
        workflow_id: str,
        action: str,
    ):

        templates = TASK_TEMPLATES.get(action)

        if not templates:
            return []

        tasks = []

        for template in templates:

            task = Task(
                workflow_id=workflow_id,
                title=template["title"],
                description=template["description"],
                department=template["department"],
                priority=template["priority"],
                status="Pending",
            )

            tasks.append(task)

        return TaskRepository.create_many(
            self.db,
            tasks,
        )