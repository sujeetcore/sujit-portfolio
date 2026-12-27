import { Link, useLocation } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import SocialIcons from './SocialIcons.jsx'

const EMAIL = 'sujit.sah.tech@gmail.com'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const heading = 'mb-4 text-sm font-semibold uppercase tracking-wider'
const linkStyle = 'text-muted transition hover:text-primary'

export default function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="border-t border-muted/15 bg-card/40 backdrop-blur">
      <motion.div
        className="mx-auto max-w-6xl px-5 py-14"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        {pathname !== '/contact' && (
          <section className="mb-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/20 to-secondary/20 p-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Let’s build something meaningful.
              </h2>
              <p className="mt-2 text-muted">
                I’m open to internships, collaborations and new ideas.
              </p>
            </div>
            <Link to="/contact" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white">
              Let’s talk
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </section>
        )}

        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1.5fr]">
          <div>
            <Link to="/" className="font-display text-xl font-bold">Sujit Sah</Link>
            <p className="mt-3 mb-5 max-w-xs text-muted">
              Building thoughtful, accessible experiences for the web.
            </p>
            <SocialIcons />
          </div>

          <nav aria-label="Footer navigation">
            <h3 className={heading}>Explore</h3>
            <ul className="space-y-2">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className={linkStyle}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={heading}>Contact</h3>
            <a href={`mailto:${EMAIL}`} className={`flex items-center gap-2 break-all ${linkStyle}`}>
              <Mail className="size-4 shrink-0" aria-hidden="true" /> {EMAIL}
            </a>
            <p className="mt-3 flex items-center gap-2 text-muted">
              <MapPin className="size-4 shrink-0" aria-hidden="true" /> Kathmandu, Nepal
            </p>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-muted/15 pt-6">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Sujit Sah.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-muted/30 transition hover:-translate-y-1 hover:border-primary hover:text-primary"
            aria-label="Back to top"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </footer>
  )
}