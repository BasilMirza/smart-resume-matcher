type BadgeListProps = {
  title: string;
  items: string[];
  tone?: 'green' | 'red' | 'blue';
}

const toneClasses = {
  green: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  red: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
  blue: 'bg-blue-500/15 text-blue-300 ring-blue-500/30',
}

export default function BadgeList({ title, items, tone = 'blue' }: BadgeListProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-300">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.length ? (
          items.map((item) => (
            <span
              key={item}
              className={`rounded-full px-3 py-1 text-sm ring-1 ${toneClasses[tone]}`}
            >
              {item}
            </span>
          ))
        ) : (
          <p className="text-sm text-slate-400">None detected.</p>
        )}
      </div>
    </div>
  )
}
