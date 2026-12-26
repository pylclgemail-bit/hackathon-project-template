# Setup notes

1. Install a supported Python version.
2. Create and activate a virtual environment.
3. Install dependencies with `pip install -r backend/requirements.txt`.
4. Copy `.env.example` to `.env` and configure values.
5. Start the API from the `backend` directory with `uvicorn app.main:app --reload`.
6. Open `http://127.0.0.1:8000/docs` to inspect the API.

Update these steps when adding a database, frontend build system, or external service.
