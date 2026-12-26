import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `block rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive ? 'bg-primary text-white' : 'text-muted hover:text-text'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-muted/15 bg-bg/80 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" onClick={close} className="font-display text-xl font-bold">
          Sujit Sah
        </Link>

        <ul className="hidden gap-1 md:flex">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end className={linkClass}>{label}</NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="p-2 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <ul className="space-y-1 px-5 pb-4 md:hidden">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end onClick={close} className={linkClass}>{label}</NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}