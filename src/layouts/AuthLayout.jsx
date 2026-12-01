import { Navigate, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import { useAuth } from '../context/useAuth'

export default function AuthLayout() {
  const { user, loading } = useAuth()
  if (loading) return <p className="center">Loading…</p>
  if (user) return <Navigate to="/analyze" replace />

  return (
    <div className="app">
      <header className="hd">
        <div className="lg">
          <div className="lgb" />
          Deepfake Voice Detector
        </div>
      </header>
      <main className="au">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}