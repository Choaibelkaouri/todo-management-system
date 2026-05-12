import { useCallback, useEffect, useMemo, useState } from 'react'
import { TaskModal } from '../components/TaskModal'
import { TaskTable } from '../components/TaskTable'
import * as taskService from '../services/taskService'

export function DashboardPage() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('create')
  const [activeTask, setActiveTask] = useState(null)
  const [busyId, setBusyId] = useState(null)

  const load = useCallback(async () => {
    setLoadError('')
    setLoading(true)
    try {
      const list = await taskService.fetchTasks()
      setTasks(Array.isArray(list) ? list : [])
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Failed to load tasks.'
      setLoadError(typeof msg === 'string' ? msg : 'Failed to load tasks.')
      setTasks([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      const da = new Date(a.dueDate ?? a.due_date ?? 0).getTime()
      const db = new Date(b.dueDate ?? b.due_date ?? 0).getTime()
      if (da !== db) return da - db
      return String(a.title ?? '').localeCompare(String(b.title ?? ''))
    })
  }, [tasks])

  function openCreate() {
    setModalMode('create')
    setActiveTask(null)
    setModalOpen(true)
  }

  function openEdit(task) {
    setModalMode('edit')
    setActiveTask(task)
    setModalOpen(true)
  }

  async function handleSubmit(payload) {
    if (modalMode === 'edit' && activeTask) {
      const id = activeTask.id ?? activeTask._id
      const updated = await taskService.updateTask(id, payload)
      setTasks((prev) => prev.map((t) => (t.id ?? t._id) === id ? { ...t, ...updated } : t))
      return
    }
    const created = await taskService.createTask(payload)
    setTasks((prev) => [created, ...prev])
  }

  async function handleDelete(task) {
    const id = task.id ?? task._id
    if (!id || !window.confirm('Delete this task?')) return
    setBusyId(id)
    try {
      await taskService.deleteTask(id)
      setTasks((prev) => prev.filter((t) => (t.id ?? t._id) !== id))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Create, update, and track tasks across your team.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-500"
          >
            New task
          </button>
        </div>
      </div>

      {loadError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-100">
          {loadError}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
          Loading tasks…
        </div>
      ) : (
        <TaskTable tasks={sortedTasks} onEdit={openEdit} onDelete={handleDelete} busyId={busyId} />
      )}

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initial={activeTask}
        mode={modalMode}
      />
    </div>
  )
}
