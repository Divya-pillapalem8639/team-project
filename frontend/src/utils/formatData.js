// Format a timestamp like "20 Mar 2026"
export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

// Format like "20 Mar 2026, 10:30 AM"
export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// How long ago — "2 days ago", "just now"
export const timeAgo = (dateStr) => {
  if (!dateStr) return '—'
  const now  = new Date()
  const date = new Date(dateStr)
  const diff = Math.floor((now - date) / 1000)

  if (diff < 60)                      return 'just now'
  if (diff < 3600)                    return `${Math.floor(diff / 60)} min ago`
  if (diff < 86400)                   return `${Math.floor(diff / 3600)} hours ago`
  if (diff < 86400 * 7)               return `${Math.floor(diff / 86400)} days ago`
  return formatDate(dateStr)
}

// Check if a date is today
export const isToday = (dateStr) => {
  if (!dateStr) return false
  const today = new Date().toDateString()
  return new Date(dateStr).toDateString() === today
}

// Check if a date was yesterday (for streak logic)
export const isYesterday = (dateStr) => {
  if (!dateStr) return false
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return new Date(dateStr).toDateString() === yesterday.toDateString()
}