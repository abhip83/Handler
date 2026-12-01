# Clean Architecture

```text
API Layer
│
├── Receives HTTP Requests
├── Returns HTTP Responses
└── No Business Logic

↓

Service Layer

├── EmailService
├── ClassifierService
├── ExtractionService

↓

Repository Layer

├── EmailRepository

↓

Database

SQLite
```



# Future Data Flow

Incoming Email

↓

Validation

↓

Classification

↓

Entity Extraction

↓

Confidence Check

↓

Repository

↓

SQLite

↓

API Response

Our Long-Term Vision

I want Handler AI to evolve into this architecture:

                Email Sources
        (Gmail / Outlook / IMAP)
                   │
                   ▼
            Email Ingestion Service
                   │
                   ▼
         AI Classification Engine
                   │
                   ▼
       Information Extraction Engine
                   │
                   ▼
          AI Decision Engine
                   │
                   ▼
          Workflow Orchestrator
                   │
                   ▼
              Task Engine
                   │
        ┌──────────┼──────────┐
        ▼          ▼          ▼
    Sales      Operations   Documentation
                   │
                   ▼
            AI Response Agent
                   │
                   ▼
             Human Approval
                   │
                   ▼
              Email Delivery
                   │
                   ▼
            Analytics Dashboard