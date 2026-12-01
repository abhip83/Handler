from fastapi import HTTPException

from app.core.enums import WorkflowStatus
from app.core.state_machine import WorkflowStateMachine
from app.models.workflow import Workflow
from app.repositories.workflow_repository import WorkflowRepository
from app.services.audit_log_service import AuditLogService
from app.services.task_generator import TaskGenerator


class WorkflowService:
    """
    Handles workflow business logic.
    """

    def __init__(self, db):
        self.db = db
        self.audit_log_service = AuditLogService(db)

    def create_workflow(
        self,
        email_id: str,
        action: str,
    ):
        """
        Creates a workflow, generates its tasks,
        and records the creation event.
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

        self.audit_log_service.log(
            entity_type="workflow",
            entity_id=workflow.id,
            action="workflow_created",
            old_value=None,
            new_value=WorkflowStatus.PENDING.value,
            reason="Workflow created from processed email.",
        )

        return workflow

    def get_all(self):
        """
        Returns all workflows.
        """

        return WorkflowRepository.get_all(
            self.db,
        )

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
        the state transition and records the change
        in the audit log.
        """

        workflow = self.get_by_id(workflow_id)

        if workflow is None:
            return None

        current_status = WorkflowStatus(
            workflow.status
        )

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

        updated_workflow = WorkflowRepository.update_status(
            self.db,
            workflow,
            status.value,
        )

        self.audit_log_service.log(
            entity_type="workflow",
            entity_id=workflow.id,
            action="status_changed",
            old_value=current_status.value,
            new_value=status.value,
            reason="Workflow status transitioned.",
        )

        return updated_workflow