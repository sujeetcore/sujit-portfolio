import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { motion, useReducedMotion } from 'framer-motion'
import SocialIcons from './SocialIcons.jsx'

const footerLinks = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const reduceMotion = useReducedMotion()

  return (
    <footer className="site-footer">
      <motion.div
        className="footer-inner"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <section className="footer-cta">
          <div>
            <p className="footer-eyebrow">Have a project in mind?</p>
            <h2>Let’s build something meaningful.</h2>
            <p className="footer-cta-copy">I’m open to internships, collaborations, and exciting ideas.</p>
          </div>
          <Link to="/contact" className="footer-contact-link">
            Let’s talk <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </section>

        <div className="footer-main">
          <div className="footer-brand-block">
            <Link to="/" className="brand-link" aria-label="Sujit Sah, home">
              <span className="brand-mark" aria-hidden="true">SS</span>
              <span className="brand-copy">
                <span className="brand-name">Sujit Sah</span>
                <span className="brand-role">Aspiring Software Engineer</span>
              </span>
            </Link>
            <p>Building thoughtful, accessible experiences for the web.</p>
          </div>

          <div className="footer-connect">
            <p className="footer-label">Connect with me</p>
            <SocialIcons />
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sujit Sah. All rights reserved.</p>
          <div className="footer-meta">
            <span><MapPin size={15} aria-hidden="true" /> Kathmandu, Nepal</span>
            <nav aria-label="Footer navigation">
              {footerLinks.map(({ to, label }) => (
                <Link key={to} to={to}>{label}</Link>
              ))}
            </nav>
            <button
              type="button"
              className="back-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
              aria-label="Back to top"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
