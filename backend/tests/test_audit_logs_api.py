from datetime import datetime, timezone
import unittest

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.db.database import Base, get_db
from app.main import app
from app.models.audit_log import AuditLog
from app.models.email import Email
from app.models.task import Task
from app.models.workflow import Workflow


class AuditLogsApiTestCase(unittest.TestCase):
    def setUp(self):
        self.engine = create_engine(
            "sqlite://",
            connect_args={"check_same_thread": False},
            poolclass=StaticPool,
        )
        self.testing_session_local = sessionmaker(
            autocommit=False,
            autoflush=False,
            bind=self.engine,
        )
        Base.metadata.create_all(bind=self.engine)

        def override_get_db():
            db = self.testing_session_local()
            try:
                yield db
            finally:
                db.close()

        app.dependency_overrides[get_db] = override_get_db
        self.client = TestClient(app)

    def tearDown(self):
        app.dependency_overrides.clear()
        Base.metadata.drop_all(bind=self.engine)
        self.engine.dispose()

    def test_get_audit_logs_returns_typed_records(self):
        db = self.testing_session_local()
        db.add(
            AuditLog(
                entity_type="workflow",
                entity_id="workflow-1",
                action="workflow_created",
                old_value=None,
                new_value="pending",
                reason="Workflow created from processed email.",
                actor_type="system",
                actor_id=None,
                created_at=datetime.now(timezone.utc),
            )
        )
        db.commit()
        db.close()

        response = self.client.get("/api/v1/audit-logs")

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(len(payload), 1)
        self.assertEqual(payload[0]["entity_type"], "workflow")
        self.assertEqual(payload[0]["entity_id"], "workflow-1")
        self.assertEqual(payload[0]["action"], "workflow_created")
        self.assertEqual(payload[0]["new_value"], "pending")
        self.assertEqual(payload[0]["actor_type"], "system")
        self.assertIn("id", payload[0])
        self.assertIn("created_at", payload[0])

    def test_existing_list_apis_still_return_successfully(self):
        db = self.testing_session_local()
        email = Email(
            id="email-1",
            sender="ops@example.com",
            recipient="handler@example.com",
            subject="Shipment update",
            body="Status request",
            status="classified",
            category="shipment_status",
            confidence=0.98,
        )
        workflow = Workflow(
            id="workflow-1",
            email_id=email.id,
            status="pending",
        )
        task = Task(
            id="task-1",
            workflow_id=workflow.id,
            title="Review shipment",
            description="Review shipment status request.",
            department="Operations",
            priority="High",
            status="Pending",
        )
        db.add_all([email, workflow, task])
        db.commit()
        db.close()

        emails_response = self.client.get("/api/v1/emails/")
        workflows_response = self.client.get("/api/v1/workflows/")
        tasks_response = self.client.get("/api/v1/tasks")

        self.assertEqual(emails_response.status_code, 200)
        self.assertEqual(workflows_response.status_code, 200)
        self.assertEqual(tasks_response.status_code, 200)
        self.assertEqual(len(emails_response.json()), 1)
        self.assertEqual(len(workflows_response.json()), 1)
        self.assertEqual(len(tasks_response.json()["tasks"]), 1)

    def test_frontend_origin_is_allowed_by_cors(self):
        response = self.client.options(
            "/api/v1/audit-logs",
            headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "GET",
            },
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.headers["access-control-allow-origin"],
            "http://localhost:3000",
        )


if __name__ == "__main__":
    unittest.main()
