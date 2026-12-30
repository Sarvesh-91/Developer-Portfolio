
import { motion } from 'framer-motion'

function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseStyles = `
    inline-flex items-center
    justify-center gap-2
    rounded-xl px-6 py-3
    text-sm font-semibold
    transition-colors
    disabled:cursor-not-allowed
    disabled:opacity-50
  `

  const variants = {
    primary: `
      bg-violet-600 text-white
      shadow-lg shadow-violet-600/20
      hover:bg-violet-700
    `,
    secondary: `
      glass-card
      text-slate-800
      hover:border-violet-500
      dark:text-slate-200
    `,
    ghost: `
      text-slate-600
      hover:bg-violet-500/10
      dark:text-slate-300
    `,
  }

  const styles = `
    ${baseStyles}
    ${variants[variant] || variants.primary}
    ${className}
  `

  const animation = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.97 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={styles}
        {...animation}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type="button"
      className={styles}
      {...animation}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button
