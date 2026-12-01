import { useNavigate } from 'react-router-dom'
import { Sun, Moon, LogOut, LifeBuoy } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { useTheme } from '../context/useTheme'

export default function Header() {
  const { user, logOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const label = user?.displayName || user?.email || 'User'
  const next = theme === 'dark' ? 'light' : 'dark'

  async function handleLogOut() {
    await logOut()
    navigate('/signin')
  }

  return (
    <header className="hd">
      <div className="lg">
        <div className="lgb" />
        Deepfake Voice Detector
      </div>
      <div className="hr">
        <button type="button" className="iconbtn" onClick={toggleTheme}
          aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
          {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
        <a href="#"><LifeBuoy size={18} aria-hidden="true" /><span className="hide-sm">Help</span></a>
        <button type="button" className="linkbtn" onClick={handleLogOut}>
          <LogOut size={18} aria-hidden="true" /><span className="hide-sm">Log out</span>
        </button>
        <div className="av" title={label}>{label.charAt(0).toUpperCase()}</div>
      </div>
    </header>
  )
}