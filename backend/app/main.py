from fastapi import FastAPI
from app.api.v1.tasks import router as tasks_router
from app.api.v1.emails import router as emails_router
from app.api.v1.workflows import router as workflows_router

from app.db.database import Base, engine

from app.models.email import Email
from app.models.workflow import Workflow
from app.models.task import Task

Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Handler API",
    description="AI-powered email operations platform for logistics companies",
    version="0.1.0",
)

app.include_router(
    emails_router,
    prefix="/api/v1",
)

app.include_router(
    workflows_router,
    prefix="/api/v1",
)

app.include_router(
    tasks_router,
    prefix="/api/v1",
)

@app.get("/")
def root():
    return {
        "message": "Welcome to Handler API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "handler-api",
        "version": "0.1.0",
    }