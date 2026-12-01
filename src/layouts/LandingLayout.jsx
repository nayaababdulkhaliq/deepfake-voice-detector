import { Link, Navigate, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import { useAuth } from '../context/useAuth'

export default function LandingLayout() {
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
        <div className="hr">
          <Link className="btn btn2" to="/signin">Sign in</Link>
          <Link className="btn" to="/signup">Sign up</Link>
        </div>
      </header>
      <main className="mn">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}