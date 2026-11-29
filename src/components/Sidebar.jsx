import { NavLink } from 'react-router-dom'

const links = [
  { to: '/analyze', label: 'Analyze Audio' },
  { to: '/result', label: 'Results' },
  { to: '/history', label: 'History' },
  { to: '/settings', label: 'Settings' },
  { to: '/about', label: 'About & FAQ' },
]

export default function Sidebar() {
  return (
    <aside className="sb">
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) => (isActive ? 'nv on' : 'nv')}
        >
          {l.label}
        </NavLink>
      ))}
    </aside>
  )
}