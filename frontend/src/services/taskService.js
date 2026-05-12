import { api } from './api'

function unwrapList(res) {
  const d = res.data
  if (Array.isArray(d)) return d
  if (Array.isArray(d?.data)) return d.data
  if (Array.isArray(d?.tasks)) return d.tasks
  if (Array.isArray(d?.items)) return d.items
  return []
}

function unwrapTask(res) {
  const d = res.data
  if (d && typeof d === 'object' && d.id != null) return d
  if (d?.data && typeof d.data === 'object') return d.data
  return d
}

export async function fetchTasks() {
  const res = await api.get('/tasks')
  return unwrapList(res)
}

export async function createTask(body) {
  const res = await api.post('/tasks', body)
  return unwrapTask(res)
}

export async function updateTask(id, body) {
  const res = await api.put(`/tasks/${id}`, body)
  return unwrapTask(res)
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`)
}
