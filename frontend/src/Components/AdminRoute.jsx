import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-[#0d1117] text-gray-500 text-sm">
      Loading...
    </div>
  )

  // Not logged in at all
  if (!user) return <Navigate to="/login" replace />

  // Logged in but not admin
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />

  return children
}