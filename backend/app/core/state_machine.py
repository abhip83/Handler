from app.core.enums import WorkflowStatus, TaskStatus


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
        Returns True if the workflow transition is allowed.
        """
        return new_status in cls.VALID_TRANSITIONS.get(
            current_status,
            set(),
        )


class TaskStateMachine:
    """
    Defines valid task state transitions.
    """

    VALID_TRANSITIONS = {
        TaskStatus.PENDING: {
            TaskStatus.IN_PROGRESS,
            TaskStatus.CANCELLED,
        },
        TaskStatus.IN_PROGRESS: {
            TaskStatus.COMPLETED,
            TaskStatus.CANCELLED,
        },
        TaskStatus.COMPLETED: set(),
        TaskStatus.CANCELLED: set(),
    }

    @classmethod
    def can_transition(
        cls,
        current_status: TaskStatus,
        new_status: TaskStatus,
    ) -> bool:
        """
        Returns True if the task transition is allowed.
        """
        return new_status in cls.VALID_TRANSITIONS.get(
            current_status,
            set(),
        )