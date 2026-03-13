from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .analyzer import analyze_resume, extract_text_from_pdf
from .config import settings
from .database import Base, engine, get_db
from .models import Analysis
from .schemas import AnalysisResponse, SavedAnalysis

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Resume Matcher API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze(
    job_description: str = Form(...),
    resume_text: str = Form(default=""),
    resume_file: UploadFile | None = File(default=None),
    db: Session = Depends(get_db),
):
    extracted_resume_text = resume_text.strip()

    if resume_file is not None:
        content = await resume_file.read()
        if resume_file.filename and resume_file.filename.lower().endswith(".pdf"):
            extracted_resume_text = extract_text_from_pdf(content)
        elif resume_file.filename and resume_file.filename.lower().endswith(".txt"):
            extracted_resume_text = content.decode("utf-8", errors="ignore")
        else:
            raise HTTPException(status_code=400, detail="Only PDF and TXT files are supported.")

    if not extracted_resume_text:
        raise HTTPException(status_code=400, detail="Provide resume text or upload a PDF/TXT file.")

    if not job_description.strip():
        raise HTTPException(status_code=400, detail="Job description is required.")

    result = analyze_resume(extracted_resume_text, job_description)

    skill_categories = {
        "Frontend": ["react", "next.js", "next js", "javascript", "typescript", "html", "css", "redux"],
        "Backend": ["python", "django", "fastapi", "node.js", "node js", "express", "rest api"],
        "Databases": ["postgresql", "mysql", "mongodb", "sql server", "redis"],
        "Cloud & DevOps": ["aws", "docker", "github actions", "jenkins", "kubernetes", "git"],
        "AI/ML": ["machine learning", "data mining", "nlp", "scikit-learn", "pandas"],
    }

    missing_skills = result.get("missing_skills", [])
    missing_by_category = {}

    for missing_skill in missing_skills:
        normalized_missing = missing_skill.strip().lower()

        for category, category_skills in skill_categories.items():
            normalized_category_skills = [skill.lower() for skill in category_skills]

            if normalized_missing in normalized_category_skills:
                if category not in missing_by_category:
                    missing_by_category[category] = []
                missing_by_category[category].append(missing_skill)
                break

    analysis = Analysis(
        job_title=result["job_title"],
        resume_excerpt=result["resume_excerpt"],
        match_score=result["match_score"],
        similarity_score=result["similarity_score"],
        matched_skills=result["matched_skills"],
        missing_skills=result["missing_skills"],
        suggestions=result["suggestions"],
    )
    db.add(analysis)
    db.commit()

    result["missing_by_category"] = missing_by_category

    return result


@app.get("/api/analyses", response_model=list[SavedAnalysis])
def list_analyses(db: Session = Depends(get_db)):
    return db.query(Analysis).order_by(Analysis.created_at.desc()).limit(10).all()