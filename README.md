# Smart Resume Matcher

Smart Resume Matcher is a full-stack AI-inspired resume analysis tool that compares a resume against a job description to determine how well they match.

It identifies matched skills, missing skills, keyword overlap, and improvement suggestions to help candidates tailor their resumes to specific roles.

The application demonstrates full-stack development, backend API design, and applied NLP techniques.

--------------------------------------------------

LIVE DEMO (LOCAL)

Frontend
http://localhost:3000

Backend API Docs
http://localhost:8000/docs

--------------------------------------------------

FEATURES

Resume Analysis
- Compare a resume against a job description
- Compute overall match score
- Compute text similarity using cosine similarity
- Extract matched skills
- Detect missing skills
- Highlight keyword overlap

Intelligent Suggestions
- Suggest improvements based on missing keywords
- Help optimize resume content for job alignment

File Support
- Upload resumes as .pdf or .txt
- Or paste resume text manually

Skill Categorization
Missing skills are grouped into categories such as:
- Backend
- Cloud & DevOps
- Frontend
- Databases
- AI / Machine Learning

History Tracking
- Previous resume analyses are stored in the database
- Allows quick review of recent comparisons

--------------------------------------------------

TECH STACK

Frontend
- Next.js 14
- TypeScript
- Tailwind CSS
- React Hooks

Backend
- FastAPI
- Python
- SQLAlchemy

AI / NLP
- scikit-learn
- Cosine Similarity
- Keyword extraction
- Regex-based skill detection

Database
- SQLite (default)
- PostgreSQL ready via DATABASE_URL

DevOps / Tools
- Docker
- Docker Compose
- Git
- GitHub

--------------------------------------------------

ARCHITECTURE

Frontend (Next.js)
        |
        | REST API
        |
Backend (FastAPI)
        |
        | ORM
        |
Database (SQLite / PostgreSQL)

--------------------------------------------------

PROJECT STRUCTURE

smart-resume-matcher
│
├── backend
│   ├── app
│   │   ├── main.py
│   │   ├── analyzer.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── database.py
│   └── requirements.txt
│
├── frontend
│   ├── app
│   ├── components
│   ├── lib
│   └── package.json
│
├── docker-compose.yml
└── README.md

--------------------------------------------------

HOW THE MATCHING WORKS

The system uses a lightweight NLP pipeline:

1. Extract skills and keywords from:
   - Resume
   - Job description

2. Convert text into vectors using TF-IDF

3. Compute Cosine Similarity

4. Calculate:
   - matched skills
   - missing skills
   - keyword overlap

5. Generate improvement suggestions.

This approach keeps the system transparent, explainable, and fast.

--------------------------------------------------

LOCAL DEVELOPMENT

1. Backend

cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

Backend runs at:
http://localhost:8000

API docs:
http://localhost:8000/docs

--------------------------------------------------

2. Frontend

cd frontend
npm install
npm run dev

Frontend runs at:
http://localhost:3000

--------------------------------------------------

DOCKER SETUP

You can run the full stack using Docker.

docker-compose up --build

--------------------------------------------------

ENVIRONMENT VARIABLES

Backend

Copy:
backend/.env.example

to:
backend/.env

Frontend

Copy:
frontend/.env.local.example

to:
frontend/.env.local

--------------------------------------------------

API ENDPOINTS

POST /api/analyze

Analyze a resume against a job description.

Form Data:
job_description: string
resume_text: optional string
resume_file: optional pdf/txt file

Response includes:
- match score
- similarity score
- matched skills
- missing skills
- categorized missing skills
- keyword overlap
- suggestions

--------------------------------------------------

GET /api/analyses

Returns recent resume analysis history.

--------------------------------------------------

FUTURE IMPROVEMENTS

Possible next features:
- ATS score estimation
- LLM-powered resume rewriting
- Resume keyword optimization
- Authentication system
- Resume export as PDF
- Job application tracking

--------------------------------------------------

WHY I BUILT THIS

I built this project to explore how AI-inspired techniques can help automate resume evaluation and assist candidates in tailoring their resumes for specific job descriptions.

The project demonstrates skills in:
- Full-stack development
- REST API design
- Natural language processing
- Modern frontend frameworks
- DevOps and containerization

--------------------------------------------------

AUTHOR

Basil Mirza

Full-Stack Software Engineer  
React • Next.js • Python • Django • Node.js • AWS • DevOps