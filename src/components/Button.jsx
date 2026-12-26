import { Link } from 'react-router'
import { motion } from 'framer-motion'

const MotionLink = motion.create(Link)

const styles = {
  primary: 'action-button action-button-primary',
  outline: 'action-button action-button-outline',
}

export default function Button({ to, variant = 'primary', children, ...props }) {
  const Component = to ? MotionLink : motion.button

  return (
    <Component
      to={to}
      className={styles[variant]}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </Component>
  )
}