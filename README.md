# Hackathon Project Template

A clean starting structure for building a problem-statement-driven project. This repository uses a **Python FastAPI backend** and a small **HTML/CSS/JavaScript frontend** as an example. Replace parts of the stack when the problem statement requires something different.

## Quick start

### 1. Backend

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\\Scripts\\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000  
Interactive API docs: http://127.0.0.1:8000/docs

### 2. Frontend

Open `frontend/index.html` in a browser. Connect it to the backend when you begin implementing the solution.

## Project structure

```text
.
├── README.md
├── .gitignore
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── backend/
│   ├── requirements.txt
│   ├── app/
│   │   ├── main.py
│   │   ├── core/          # Settings, security, shared configuration
│   │   ├── api/routes/    # HTTP endpoints
│   │   ├── db/            # Database connection and session
│   │   ├── models/        # Database models
│   │   ├── schemas/       # Request/response validation
│   │   ├── services/      # Business logic
│   │   └── utils/         # Reusable helpers
│   └── tests/
├── frontend/
│   ├── index.html
│   └── src/
│       ├── main.js
│       ├── styles/
│       └── assets/
├── docs/
├── scripts/
└── .github/workflows/
```

## Before submitting a hackathon project

- [ ] Explain the problem, target users, and proposed solution.
- [ ] Add setup instructions and required environment variables.
- [ ] Validate inputs and handle errors.
- [ ] Add authentication/authorization only when the use case needs them.
- [ ] Add tests for important behaviour.
- [ ] Never commit secrets, private keys, or real user data.
- [ ] Document architecture, APIs, and major design decisions.
- [ ] Include screenshots, a demo link, and a short demo video if available.
- [ ] Verify the deployed app from a fresh browser/session.

## Adapt this template

Do not create every possible folder just because it exists in a template. Keep what the problem needs; remove unused layers. For a frontend-only, mobile, ML, data, or Streamlit project, change the structure and dependencies accordingly.

## Environment variables

Copy `.env.example` to `.env` and fill in local values. Keep `.env` out of Git.

## License

Choose a license before making the project public. A placeholder LICENSE file is intentionally not included.
