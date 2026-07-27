from fastapi import HTTPException

from app.core.enums import WorkflowStatus
from app.core.state_machine import WorkflowStateMachine
from app.models.workflow import Workflow
from app.repositories.workflow_repository import WorkflowRepository
from app.services.task_generator import TaskGenerator


class WorkflowService:
    """
    Handles workflow business logic.
    """

    def __init__(self, db):
        self.db = db

    def create_workflow(
        self,
        email_id: str,
        action: str,
    ):
        """
        Creates a workflow and automatically generates
        the operational tasks.
        """

        workflow = Workflow(
            email_id=email_id,
            status=WorkflowStatus.PENDING.value,
        )

        workflow = WorkflowRepository.create(
            self.db,
            workflow,
        )

        TaskGenerator(self.db).generate(
            workflow_id=workflow.id,
            action=action,
        )

        return workflow

    def get_all(self):
        """
        Returns all workflows.
        """
        return WorkflowRepository.get_all(self.db)

    def get_by_id(
        self,
        workflow_id: str,
    ):
        """
        Returns a workflow by ID.
        """
        return WorkflowRepository.get_by_id(
            self.db,
            workflow_id,
        )

    def update_status(
        self,
        workflow_id: str,
        status: WorkflowStatus,
    ):
        """
        Updates workflow status after validating
        the state transition.
        """

        workflow = self.get_by_id(workflow_id)

        if workflow is None:
            return None

        current_status = WorkflowStatus(workflow.status)

        if not WorkflowStateMachine.can_transition(
            current_status,
            status,
        ):
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Invalid workflow transition "
                    f"from '{current_status.value}' "
                    f"to '{status.value}'."
                ),
            )

        return WorkflowRepository.update_status(
            self.db,
            workflow,
            status.value,
        )