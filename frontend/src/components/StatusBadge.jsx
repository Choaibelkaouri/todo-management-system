const styles = {
  TODO: 'bg-slate-100 text-slate-700 ring-slate-500/15 dark:bg-slate-800/80 dark:text-slate-200',

  IN_PROGRESS:
    'bg-amber-100 text-amber-900 ring-amber-500/20 dark:bg-amber-950/60 dark:text-amber-100',

  DONE:
    'bg-emerald-100 text-emerald-900 ring-emerald-500/20 dark:bg-emerald-950/50 dark:text-emerald-100',
}

const labels = {
  TODO: 'To do',
  IN_PROGRESS: 'In progress',
  DONE: 'Done',
}

function normalize(status) {
  const s = String(status || 'TODO').toUpperCase()

  if (styles[s]) return s

  return 'TODO'
}

export function StatusBadge({ status }) {
  const key = normalize(status)

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
        styles[key] ?? styles.TODO
      }`}
    >
      {labels[key] ?? status}
    </span>
  )
}