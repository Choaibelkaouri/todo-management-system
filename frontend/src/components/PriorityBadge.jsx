const styles = {
  low: 'bg-slate-100 text-slate-700 ring-slate-500/15 dark:bg-slate-800/80 dark:text-slate-200',
  medium:
    'bg-amber-100 text-amber-900 ring-amber-500/20 dark:bg-amber-950/60 dark:text-amber-100',
  high: 'bg-rose-100 text-rose-900 ring-rose-500/25 dark:bg-rose-950/45 dark:text-rose-100',
  urgent:
    'bg-red-200 text-red-950 ring-red-500/30 dark:bg-red-950/55 dark:text-red-100',
}

function normalize(priority) {
  const p = String(priority || 'medium').toLowerCase()
  if (styles[p]) return p
  return 'medium'
}

export function PriorityBadge({ priority }) {
  const key = normalize(priority)
  const label = key.charAt(0).toUpperCase() + key.slice(1)
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[key]}`}
    >
      {label}
    </span>
  )
}
