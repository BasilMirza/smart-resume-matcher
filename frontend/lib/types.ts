export type AnalysisResult = {
  job_title: string
  match_score: number
  similarity_score: number
  matched_skills: string[]
  missing_skills: string[]
  keyword_overlap: string[]
  suggestions: string[]
  resume_excerpt: string
  missing_by_category: Record<string, string[]>
}

export type SavedAnalysis = {
  id: number
  created_at: string
  job_title: string
  resume_excerpt: string
  match_score: number
  similarity_score: number
  matched_skills: string[]
  missing_skills: string[]
  suggestions: string[]
}