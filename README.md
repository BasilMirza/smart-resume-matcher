# Smart Resume Matcher

Smart Resume Matcher is a full-stack web application that analyzes a resume against a job description and calculates a match score.

It highlights missing skills and suggests improvements to help candidates better align their resumes with job requirements.

# Tech Stack:
- Next.js
- FastAPI
- PostgreSQL
- Python NLP
- Docker

- Frontend: Next.js 14, TypeScript, Tailwind CSS
- Backend: FastAPI, SQLAlchemy
- AI/NLP: scikit-learn, regex-based skill extraction, cosine similarity
- Database: SQLite by default, PostgreSQL-ready via `DATABASE_URL`
- DevOps: Docker + docker-compose

## Features

- Upload a resume as `.pdf` or `.txt`, or paste resume text manually
- Paste a job description
- Compute:
  - overall match score
  - cosine similarity score
  - matched skills
  - missing skills
  - keyword overlap
  - tailored improvement suggestions
- Persist analyses to a database
- View recent analysis history

## Project Structure

```text
smart-resume-matcher/
  backend/
  frontend/
  docker-compose.yml
  README.md
```

## Local Development

### 1. Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`
Backend runs on `http://localhost:8000`

## Docker

```bash
docker-compose up --build
```

## Environment Variables

### Backend

Copy `backend/.env.example` to `backend/.env`.

### Frontend

Copy `frontend/.env.local.example` to `frontend/.env.local`.

## API

### `POST /api/analyze`
Accepts multipart form data:
- `job_description`: string
- `resume_text`: optional string
- `resume_file`: optional `.pdf` or `.txt`

### `GET /api/analyses`
Returns recent saved analyses.

## Notes

- The matching logic is intentionally interview-friendly and easy to explain.
- You can later replace the NLP pipeline with embeddings or an LLM.
