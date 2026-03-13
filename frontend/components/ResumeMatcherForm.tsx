"use client";

import { useEffect, useState } from "react";

import BadgeList from "@/components/BadgeList";
import AnalysisHistory from "@/components/AnalysisHistory";
import { AnalysisResult, SavedAnalysis } from "@/lib/types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

const sampleResume = `Basil Mirza\nFull-Stack Software Engineer\n\nExperienced in React, Next.js, Node.js, Django, Python, TypeScript, PostgreSQL, MongoDB, Docker, AWS, and CI/CD workflows. Built scalable APIs, dashboards, and cloud-ready web applications.`;
const sampleJD = `Full-Stack Software Engineer\nWe are looking for an engineer with experience in React, Next.js, Node.js, REST APIs, PostgreSQL, Docker, AWS, and GitHub Actions. Experience with Python and scalable backend services is a plus.`;

export default function ResumeMatcherForm() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<SavedAnalysis[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    const res = await fetch(`${API_BASE}/api/analyses`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setHistory(data);
    }
  };

  useEffect(() => {
    fetchHistory().catch(() => {});
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("job_description", jobDescription);
      formData.append("resume_text", resumeText);
      if (file) {
        formData.append("resume_file", file);
      }

      const res = await fetch(`${API_BASE}/api/analyze`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Analysis failed.");
      }

      setResult(data);
      await fetchHistory();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unexpected error occurred.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <header className="mb-10">
        <div className="mb-4 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-300">
          Resume Analysis
        </div>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Smart Resume Matcher
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">
          Compare a resume against a job description, calculate fit, highlight
          missing skills, and generate targeted improvement suggestions.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20">
          <h2 className="mb-5 text-xl font-semibold text-white">
            Run Analysis
          </h2>
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Resume text
              </label>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows={8}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-blue-500"
                placeholder="Paste resume text here"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Or upload resume (.pdf or .txt)
              </label>
              <input
                type="file"
                accept=".pdf,.txt"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="block w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-blue-500/20 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-300 hover:file:bg-blue-500/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Job description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={8}
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none ring-0 placeholder:text-slate-500 focus:border-blue-500"
                placeholder="Paste job description here"
              />
            </div>

            {error && (
              <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                {error}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Analyzing..." : "Analyze Resume"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setResumeText(sampleResume);
                  setJobDescription(sampleJD);
                  setFile(null);
                  setError("");
                }}
                className="rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500"
              >
                Load Sample Data
              </button>
            </div>
          </form>
        </section>

        <section className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-sm uppercase tracking-wide text-slate-400">
                Overall Match
              </p>
              <p className="mt-3 text-4xl font-bold text-white">
                {result?.match_score ?? "--"}%
              </p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-sm uppercase tracking-wide text-slate-400">
                Text Similarity
              </p>
              <p className="mt-3 text-4xl font-bold text-white">
                {result?.similarity_score ?? "--"}%
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="mb-2 text-xl font-semibold text-white">
              Analysis Summary
            </h2>
            <p className="text-sm text-slate-400">
              {result?.job_title || "Run an analysis to see results."}
            </p>
            {result && (
              <>
                <p className="mt-4 text-sm text-slate-300">
                  <span className="font-medium text-slate-100">
                    Resume excerpt:
                  </span>{" "}
                  {result.resume_excerpt}
                </p>
                <div className="mt-5 space-y-4">
                  <BadgeList
                    title="Matched Skills"
                    items={result.matched_skills}
                    tone="green"
                  />

                  <BadgeList
                    title="Missing Skills"
                    items={result.missing_skills}
                    tone="red"
                  />

                  {result.missing_by_category &&
                    Object.keys(result.missing_by_category).length > 0 && (
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-300">
                          Missing Skills by Category
                        </h3>

                        <div className="space-y-3">
                          {Object.entries(result.missing_by_category).map(
                            ([category, skills]) => (
                              <div key={category}>
                                <p className="mb-2 text-sm font-medium text-slate-200">
                                  {category}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                  {skills.map((skill) => (
                                    <span
                                      key={skill}
                                      className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-300"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    )}

                  <BadgeList
                    title="Keyword Overlap"
                    items={result.keyword_overlap}
                    tone="blue"
                  />
                </div>
                <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-300">
                    Suggestions
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm text-slate-300">
                    {result.suggestions.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </section>
      </div>

      <div className="mt-8">
        <AnalysisHistory items={history} />
      </div>
    </div>
  );
}
