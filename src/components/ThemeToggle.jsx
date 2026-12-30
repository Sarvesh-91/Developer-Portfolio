
import { Moon, Sun } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      title={
        isDark
          ? 'Light mode'
          : 'Dark mode'
      }
      className="
        glass-card
        relative flex h-11 w-11
        items-center justify-center
        overflow-hidden rounded-xl
        text-slate-700
        transition-colors
        hover:border-violet-500
        dark:text-slate-200
      "
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{
            opacity: 0,
            rotate: -90,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            rotate: 90,
            scale: 0.5,
          }}
          transition={{ duration: 0.18 }}
        >
          {isDark ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

export default ThemeToggle
