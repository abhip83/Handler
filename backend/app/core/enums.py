from enum import Enum


class EmailCategory(str, Enum):
    QUOTE_REQUEST = "quote_request"
    BOOKING_REQUEST = "booking_request"
    SHIPMENT_STATUS = "shipment_status"
    DOCUMENT_REQUEST = "document_request"
    UNRELATED = "unrelated"


class WorkflowAction(str, Enum):
    GENERATE_QUOTE = "generate_quote"
    CREATE_BOOKING = "create_booking"
    CHECK_TRACKING = "check_tracking"
    REQUEST_DOCUMENTS = "request_documents"
    MANUAL_REVIEW = "manual_review"


class Department(str, Enum):
    SALES = "Sales"
    OPERATIONS = "Operations"
    DOCUMENTATION = "Documentation"
    SUPPORT = "Support"


class Priority(str, Enum):
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"


class AutomationLevel(str, Enum):
    AUTOMATIC = "automatic"
    HUMAN_REVIEW = "human_review"


class WorkflowStatus(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class TaskStatus(str, Enum):
    PENDING = "Pending"
    IN_PROGRESS = "In Progress"
    COMPLETED = "Completed"
    CANCELLED = "Cancelled"


class TaskDepartment(str, Enum):
    SALES = "Sales"
    OPERATIONS = "Operations"
    DOCUMENTATION = "Documentation"
    SUPPORT = "Support"