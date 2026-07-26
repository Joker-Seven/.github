export const URGENT_WINDOW_MS = 24 * 60 * 60 * 1000

export function isUrgent(deadline, now = Date.now()) {
  if (!deadline) return false
  const deadlineTime = new Date(deadline).getTime()
  if (Number.isNaN(deadlineTime)) return false
  return deadlineTime - now <= URGENT_WINDOW_MS
}

export function isOverdue(deadline, now = Date.now()) {
  if (!deadline) return false
  const deadlineTime = new Date(deadline).getTime()
  if (Number.isNaN(deadlineTime)) return false
  return deadlineTime - now < 0
}

export function formatDeadline(deadline) {
  if (!deadline) return ''
  const date = new Date(deadline)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatTimeRemaining(deadline, now = Date.now()) {
  if (!deadline) return ''
  const deadlineTime = new Date(deadline).getTime()
  if (Number.isNaN(deadlineTime)) return ''
  const diffMs = deadlineTime - now
  const overdue = diffMs < 0
  const absMs = Math.abs(diffMs)
  const hours = Math.floor(absMs / (60 * 60 * 1000))
  const minutes = Math.floor((absMs % (60 * 60 * 1000)) / (60 * 1000))

  let label
  if (hours >= 24) {
    const days = Math.floor(hours / 24)
    label = `${days}d`
  } else if (hours >= 1) {
    label = `${hours}h ${minutes}m`
  } else {
    label = `${minutes}m`
  }

  return overdue ? `Overdue by ${label}` : `${label} left`
}
