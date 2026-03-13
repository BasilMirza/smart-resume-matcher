from datetime import datetime

from pydantic import BaseModel, Field


class AnalysisResponse(BaseModel):
    job_title: str
    match_score: int = Field(ge=0, le=100)
    similarity_score: int = Field(ge=0, le=100)
    matched_skills: list[str]
    missing_skills: list[str]
    missing_by_category: dict[str, list[str]] = {}
    keyword_overlap: list[str]
    suggestions: list[str]
    resume_excerpt: str


class SavedAnalysis(BaseModel):
    id: int
    created_at: datetime
    job_title: str
    resume_excerpt: str
    match_score: int
    similarity_score: int
    matched_skills: list[str]
    missing_skills: list[str]
    missing_by_category: dict[str, list[str]] = {}
    suggestions: list[str]

    class Config:
        from_attributes = True