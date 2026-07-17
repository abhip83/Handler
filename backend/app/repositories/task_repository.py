from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.models.task import Task


class TaskRepository:

    @staticmethod
    def create(db: Session, task: Task) -> Task:
        db.add(task)
        db.commit()
        db.refresh(task)
        return task

    @staticmethod
    def create_many(db: Session, tasks: list[Task]) -> list[Task]:
        db.add_all(tasks)
        db.commit()

        for task in tasks:
            db.refresh(task)

        return tasks

    @staticmethod
    def get_all(db: Session):
        return (
            db.query(Task)
            .order_by(Task.created_at.desc())
            .all()
        )

    @staticmethod
    def get_by_id(db: Session, task_id: str):
        return (
            db.query(Task)
            .filter(Task.id == task_id)
            .first()
        )

    @staticmethod
    def get_by_workflow_id(db: Session, workflow_id: str):
        return (
            db.query(Task)
            .filter(Task.workflow_id == workflow_id)
            .order_by(Task.created_at.asc())
            .all()
        )

    @staticmethod
    def update_status(
        db: Session,
        task: Task,
        status: str,
    ) -> Task:

        task.status = status

        if status.lower() == "completed":
            task.completed_at = datetime.now(timezone.utc)

        db.commit()
        db.refresh(task)

        return task

    @staticmethod
    def assign(
        db: Session,
        task: Task,
        assigned_to: str,
    ) -> Task:

        task.assigned_to = assigned_to

        db.commit()
        db.refresh(task)

        return task

    @staticmethod
    def update(db: Session, task: Task) -> Task:
        db.commit()
        db.refresh(task)
        return task

    @staticmethod
    def delete(db: Session, task: Task):
        db.delete(task)
        db.commit()