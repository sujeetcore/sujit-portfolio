import { Link } from 'react-router'
import { motion } from 'framer-motion'

const MotionLink = motion.create(Link)

const styles = {
  primary: 'bg-gradient-to-r from-primary to-secondary text-white',
  outline: 'border border-muted/40 hover:border-primary hover:text-primary',
}

export default function Button({ to, variant = 'primary', children, ...props }) {
  const Component = to ? MotionLink : motion.button

  return (
    <Component
      to={to}
      className={`inline-block rounded-full px-6 py-3 text-sm font-semibold ${styles[variant]}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </Component>
  )
}