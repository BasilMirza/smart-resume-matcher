import io
import re
from typing import Iterable

from pypdf import PdfReader
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

SKILL_KEYWORDS = [
    "python", "javascript", "typescript", "java", "react", "next.js", "nextjs",
    "node.js", "nodejs", "express", "django", "fastapi", "flask", "rest api",
    "postgresql", "mysql", "mongodb", "redis", "sql", "docker", "kubernetes",
    "aws", "ec2", "s3", "lambda", "ci/cd", "github actions", "jenkins", "git",
    "tailwind", "redux", "microservices", "machine learning", "data mining", "nlp",
    "pandas", "scikit-learn", "tensorflow", "pytorch", "linux", "system design",
    "agile", "scrum", "graphql", "html", "css"
]

NORMALIZED_SKILLS = {
    "nextjs": "Next.js",
    "next.js": "Next.js",
    "nodejs": "Node.js",
    "node.js": "Node.js",
    "react": "React",
    "typescript": "TypeScript",
    "javascript": "JavaScript",
    "python": "Python",
    "java": "Java",
    "express": "Express",
    "django": "Django",
    "fastapi": "FastAPI",
    "flask": "Flask",
    "rest api": "REST API",
    "postgresql": "PostgreSQL",
    "mysql": "MySQL",
    "mongodb": "MongoDB",
    "redis": "Redis",
    "sql": "SQL",
    "docker": "Docker",
    "kubernetes": "Kubernetes",
    "aws": "AWS",
    "ec2": "EC2",
    "s3": "S3",
    "lambda": "Lambda",
    "ci/cd": "CI/CD",
    "github actions": "GitHub Actions",
    "jenkins": "Jenkins",
    "git": "Git",
    "tailwind": "Tailwind CSS",
    "redux": "Redux",
    "microservices": "Microservices",
    "machine learning": "Machine Learning",
    "data mining": "Data Mining",
    "nlp": "NLP",
    "pandas": "Pandas",
    "scikit-learn": "scikit-learn",
    "tensorflow": "TensorFlow",
    "pytorch": "PyTorch",
    "linux": "Linux",
    "system design": "System Design",
    "agile": "Agile",
    "scrum": "Scrum",
    "graphql": "GraphQL",
    "html": "HTML",
    "css": "CSS",
}


def extract_text_from_pdf(file_bytes: bytes) -> str:
    reader = PdfReader(io.BytesIO(file_bytes))
    return "\n".join(page.extract_text() or "" for page in reader.pages).strip()


def normalize_whitespace(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def extract_skills(text: str) -> list[str]:
    lowered = text.lower()
    found = []
    for keyword in SKILL_KEYWORDS:
        if keyword in lowered:
            found.append(NORMALIZED_SKILLS[keyword])
    return sorted(set(found))


def compute_similarity(resume_text: str, job_description: str) -> int:
    vectorizer = TfidfVectorizer(stop_words="english")
    matrix = vectorizer.fit_transform([resume_text, job_description])
    score = cosine_similarity(matrix[0:1], matrix[1:2])[0][0]
    return round(score * 100)


def infer_job_title(job_description: str) -> str:
    first_line = job_description.strip().splitlines()[0] if job_description.strip() else "Untitled Role"
    return first_line[:255] or "Untitled Role"


def summarize_excerpt(text: str, max_len: int = 180) -> str:
    clean = normalize_whitespace(text)
    return clean[:max_len] + ("..." if len(clean) > max_len else "")


def build_suggestions(missing_skills: Iterable[str], similarity_score: int) -> list[str]:
    suggestions = []
    missing_skills = list(missing_skills)
    if missing_skills:
        suggestions.append(
            f"Add evidence for these missing skills if you have used them: {', '.join(missing_skills[:6])}."
        )
    if similarity_score < 50:
        suggestions.append("Tailor your summary and project bullets to better reflect the target role's keywords.")
    suggestions.append("Quantify impact with metrics such as performance gains, users served, or deployment scale.")
    suggestions.append("Use project bullets that explicitly mention architecture, APIs, cloud, and collaboration outcomes.")
    return suggestions


def analyze_resume(resume_text: str, job_description: str) -> dict:
    normalized_resume = normalize_whitespace(resume_text)
    normalized_job = normalize_whitespace(job_description)

    resume_skills = extract_skills(normalized_resume)
    jd_skills = extract_skills(normalized_job)

    matched = sorted(set(resume_skills).intersection(jd_skills))
    missing = sorted(set(jd_skills) - set(resume_skills))
    overlap = matched[:]

    similarity_score = compute_similarity(normalized_resume, normalized_job) if normalized_resume and normalized_job else 0

    skill_score = 0
    if jd_skills:
        skill_score = round((len(matched) / len(set(jd_skills))) * 100)

    match_score = round((similarity_score * 0.45) + (skill_score * 0.55))
    suggestions = build_suggestions(missing, similarity_score)

    return {
        "job_title": infer_job_title(job_description),
        "match_score": max(0, min(match_score, 100)),
        "similarity_score": max(0, min(similarity_score, 100)),
        "matched_skills": matched,
        "missing_skills": missing,
        "keyword_overlap": overlap,
        "suggestions": suggestions,
        "resume_excerpt": summarize_excerpt(normalized_resume),
    }
