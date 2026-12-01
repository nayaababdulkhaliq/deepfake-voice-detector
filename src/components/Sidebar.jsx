import { NavLink } from 'react-router-dom'
import { AudioWaveform, ClipboardCheck, History, Settings, Info } from 'lucide-react'

const links = [
  { to: '/analyze', label: 'Analyze Audio', Icon: AudioWaveform },
  { to: '/result', label: 'Results', Icon: ClipboardCheck },
  { to: '/history', label: 'History', Icon: History },
  { to: '/settings', label: 'Settings', Icon: Settings },
  { to: '/about', label: 'About & FAQ', Icon: Info },
]

export default function Sidebar() {
  return (
    <aside className="sb">
      {links.map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'nv on' : 'nv')}>
          <Icon size={18} aria-hidden="true" />
          {label}
        </NavLink>
      ))}
    </aside>
  )
}