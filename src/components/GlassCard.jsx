
import { motion } from 'framer-motion'

function GlassCard({
  children,
  className = '',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.5,
        delay,
      }}
      whileHover={{
        y: -5,
      }}
      className={`
        glass-card rounded-2xl
        p-6 transition-colors
        hover:border-violet-500/50
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard
