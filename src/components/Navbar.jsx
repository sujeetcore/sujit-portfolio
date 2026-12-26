import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `nav-link block rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive ? 'is-active' : 'text-muted hover:text-text'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const close = () => setOpen(false)

  const items = links.map(({ to, label }) => (
    <li key={to}>
      <NavLink to={to} end onClick={close} className={linkClass}>{label}</NavLink>
    </li>
  ))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-muted/15 bg-bg/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" onClick={close} className="brand-link" aria-label="Sujit Sah, home">
          <span className="brand-mark" aria-hidden="true">SS</span>
          <span className="brand-copy">
            <span className="brand-name">Sujit Sah</span>
            <span className="brand-role">Full Stack Developer</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ul className="hidden gap-1 md:flex">{items}</ul>
          <button
            type="button"
            onClick={toggleTheme}
            className="nav-action"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="nav-action md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <ul
        id="mobile-navigation"
        className={`mobile-navigation space-y-1 px-5 pb-4 md:hidden ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        {items}
      </ul>
    </header>
  )
}