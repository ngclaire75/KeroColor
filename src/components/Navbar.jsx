import { Link } from 'react-router-dom'
import './Navbar.css'

const links = [
  { label: 'home',          href: '/'        },
  { label: 'color palette', href: '/palette' },
  { label: 'explore',       href: '/explore' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      {links.map(l => (
        <Link key={l.label} to={l.href} className="nav-link">{l.label}</Link>
      ))}
    </nav>
  )
}
