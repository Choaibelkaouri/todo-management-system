import { PriorityBadge } from './PriorityBadge'
import { StatusBadge } from './StatusBadge'

function formatDate(value) {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function TaskTable({ tasks, onEdit, onDelete, busyId }) {
  if (!tasks.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900/40">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No tasks yet</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Create your first task to see it listed here.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
          <thead className="bg-slate-50/90 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-900/80 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3 sm:px-6">Task</th>
              <th className="hidden px-4 py-3 md:table-cell sm:px-6">Status</th>
              <th className="hidden px-4 py-3 lg:table-cell sm:px-6">Priority</th>
              <th className="hidden px-4 py-3 xl:table-cell sm:px-6">Due</th>
              <th className="px-4 py-3 text-right sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {tasks.map((task) => {
              const id = task.id ?? task._id
              const title = task.title ?? task.name ?? 'Untitled'
              const description = task.description ?? ''
              const loading = busyId === id
              return (
                <tr
                  key={id}
                  className="bg-white/80 hover:bg-slate-50/90 dark:bg-transparent dark:hover:bg-slate-800/50"
                >
                  <td className="px-4 py-4 sm:px-6">
                    <div className="font-medium text-slate-900 dark:text-slate-100">{title}</div>
                    {description ? (
                      <div className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                        {description}
                      </div>
                    ) : null}
                    <div className="mt-2 flex flex-wrap gap-2 md:hidden">
                      <StatusBadge status={task.status} />
                      <PriorityBadge priority={task.priority} />
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 md:table-cell sm:px-6">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="hidden px-4 py-4 lg:table-cell sm:px-6">
                    <PriorityBadge priority={task.priority} />
                  </td>
                  <td className="hidden px-4 py-4 text-slate-600 xl:table-cell sm:px-6 dark:text-slate-300">
                    {formatDate(task.dueDate ?? task.due_date)}
                  </td>
                  <td className="px-4 py-4 text-right sm:px-6">
                    <div className="inline-flex flex-wrap justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(task)}
                        disabled={loading}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(task)}
                        disabled={loading}
                        className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
