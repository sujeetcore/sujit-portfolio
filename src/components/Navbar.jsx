import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const iconButton =
  'grid size-10 place-items-center rounded-full border border-muted/20 transition hover:border-primary hover:text-primary'

function NavItem({ to, label, pillId, onClick }) {
  return (
    <li>
      <NavLink
        to={to}
        end
        onClick={onClick}
        className={({ isActive }) =>
          `relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            isActive ? 'text-white' : 'text-muted hover:text-text'
          }`
        }
      >
        {({ isActive }) => (
          <>
            {isActive && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{label}</span>
          </>
        )}
      </NavLink>
    </li>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-lg transition ${
        scrolled || open ? 'border-muted/20 bg-bg/90 shadow-lg' : 'border-transparent bg-bg/40'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main navigation">
        <Link to="/" onClick={close} className="group flex items-center gap-3" aria-label="Sujit Sah, home">
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary font-display text-sm font-bold text-white transition group-hover:rotate-6">
            SS
          </span>
          <span className="leading-tight">
            <span className="block font-display font-bold">Sujit Sah</span>
            <span className="block text-xs text-muted">Full Stack Developer</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ul className="mr-3 hidden gap-1 md:flex">
            {links.map((link) => (
              <NavItem key={link.to} {...link} pillId="desktop-pill" />
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            className={iconButton}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
              {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`${iconButton} md:hidden`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-navigation"
            className="space-y-1 overflow-hidden px-5 md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {links.map((link) => (
              <NavItem key={link.to} {...link} pillId="mobile-pill" onClick={close} />
            ))}
            <li aria-hidden="true" className="h-3" />
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
