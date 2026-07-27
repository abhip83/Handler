from app.core.enums import WorkflowStatus

class WorkflowStateMachine:
    """
    Defines valid workflow state transitions.
    """

    VALID_TRANSITIONS = {
        WorkflowStatus.PENDING: {
            WorkflowStatus.IN_PROGRESS,
            WorkflowStatus.CANCELLED,
        },
        WorkflowStatus.IN_PROGRESS: {
            WorkflowStatus.COMPLETED,
            WorkflowStatus.CANCELLED,
        },
        WorkflowStatus.COMPLETED: set(),
        WorkflowStatus.CANCELLED: set(),
    }

    @classmethod
    def can_transition(
        cls,
        current_status: WorkflowStatus,
        new_status: WorkflowStatus,
    ) -> bool:
        """
        Returns True if the transition is allowed.
        """
        return new_status in cls.VALID_TRANSITIONS.get(current_status, set())