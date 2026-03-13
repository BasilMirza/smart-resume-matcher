import { SavedAnalysis } from '@/lib/types'

export default function AnalysisHistory({ items }: { items: SavedAnalysis[] }) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Recent Analyses</h2>
        <span className="text-sm text-slate-400">Last {items.length}</span>
      </div>

      <div className="space-y-4">
        {items.length ? items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
            <div className="mb-2 flex flex-wrap items-center gap-2 justify-between">
              <h3 className="font-medium text-slate-100">{item.job_title}</h3>
              <span className="rounded-full bg-blue-500/15 px-3 py-1 text-sm text-blue-300 ring-1 ring-blue-500/30">
                Match {item.match_score}%
              </span>
            </div>
            <p className="mb-3 text-sm text-slate-400">{new Date(item.created_at).toLocaleString()}</p>
            <p className="mb-3 text-sm text-slate-300">{item.resume_excerpt}</p>
            <div className="flex flex-wrap gap-2">
              {item.matched_skills.slice(0, 6).map((skill) => (
                <span key={skill} className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-300 ring-1 ring-emerald-500/30">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )) : (
          <p className="text-sm text-slate-400">Run an analysis to populate history.</p>
        )}
      </div>
    </section>
  )
}
