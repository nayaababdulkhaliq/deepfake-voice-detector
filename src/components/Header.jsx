import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function Header() {
  const { user, logOut } = useAuth()
  const navigate = useNavigate()
  const label = user?.displayName || user?.email || 'User'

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
        <a href="#">Help</a>
        <button type="button" className="linkbtn" onClick={handleLogOut}>Log out</button>
        <div className="av" title={label}>{label.charAt(0).toUpperCase()}</div>
      </div>
    </header>
  )
}