import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  if (loading) return <p className="center">Loading…</p>
  return user ? <Outlet /> : <Navigate to="/signin" replace />
}