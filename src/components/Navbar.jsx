
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'

import Container from './Container'
import ThemeToggle from './ThemeToggle'
import { personalInfo } from '../data/portfolio'

const navLinks = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'experience', name: 'Experience' },
  { id: 'skills', name: 'Skills' },
  { id: 'projects', name: 'Projects' },
  { id: 'certifications', name: 'Certifications' },
  { id: 'contact', name: 'Contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = 'home'

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id)

        if (
          section &&
          section.getBoundingClientRect().top <= 150
        ) {
          currentSection = link.id
        }
      })

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10
      ) {
        currentSection = 'contact'
      }

      setActiveSection(currentSection)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleNavigation = (event, id) => {
    event.preventDefault()

    const section = document.getElementById(id)

    if (!section) {
      console.warn(`Section not found: ${id}`)
      return
    }

    setActiveSection(id)
    setMenuOpen(false)

    window.history.replaceState(null, '', `#${id}`)

    requestAnimationFrame(() => {
      const offset = 100

      const top =
        section.getBoundingClientRect().top +
        window.scrollY -
        offset

      window.scrollTo({
        top: Math.max(0, top),
        behavior: 'smooth',
      })
    })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
        glass-card sticky top-0 z-50
        border-x-0 border-t-0 shadow-sm
      "
    >
      <Container
        className="
          flex h-20 items-center
          justify-between gap-4
        "
      >
        {/* Portfolio Logo */}

        <a
          href="#home"
          onClick={(event) =>
            handleNavigation(event, 'home')
          }
          className="flex shrink-0 items-center gap-3"
        >
          <motion.span
            whileHover={{
              rotate: 8,
              scale: 1.08,
            }}
            className="
              flex h-11 w-11 items-center
              justify-center rounded-xl
              bg-gradient-to-br
              from-violet-600 to-blue-600
              font-bold text-white
              shadow-lg shadow-violet-500/20
            "
          >
            {personalInfo.initials}
          </motion.span>

          <span className="text-lg font-bold">
            Sarvesh
            <span className="text-violet-500">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) =>
                handleNavigation(event, link.id)
              }
              aria-current={
                activeSection === link.id
                  ? 'location'
                  : undefined
              }
              className={`
                relative whitespace-nowrap
                py-2 text-sm font-medium
                transition-colors
                ${
                  activeSection === link.id
                    ? 'text-violet-600 dark:text-violet-400'
                    : 'text-slate-600 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400'
                }
              `}
            >
              {link.name}

              {activeSection === link.id && (
                <motion.span
                  layoutId="active-navigation"
                  className="
                    absolute bottom-0 left-0 right-0
                    h-[2px] rounded-full bg-violet-500
                  "
                />
              )}
            </a>
          ))}
        </nav>

        {/* Right-side Actions */}

        <div className="flex items-center gap-3">

          <ThemeToggle />

          <a
            href={personalInfo.resume}
            download
            className="
              hidden items-center gap-2
              rounded-xl bg-violet-600
              px-4 py-3 text-sm font-semibold
              text-white transition-colors
              hover:bg-violet-700 lg:flex
            "
          >
            <Download size={16} />
            Resume
          </a>

          {/* Mobile Menu Button */}

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-label={
              menuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="
              glass-card flex h-11 w-11
              items-center justify-center
              rounded-xl lg:hidden
            "
          >
            {menuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </motion.button>

        </div>
      </Container>

      {/* Mobile Navigation */}

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: 'auto',
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{ duration: 0.25 }}
            className="
              absolute left-0 right-0 top-full
              overflow-hidden
              border-t border-slate-200
              bg-white/95 backdrop-blur-xl
              dark:border-slate-800
              dark:bg-slate-900/95
              lg:hidden
            "
          >
            <Container className="space-y-2 py-4">

              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) =>
                    handleNavigation(event, link.id)
                  }
                  aria-current={
                    activeSection === link.id
                      ? 'location'
                      : undefined
                  }
                  className={`
                    block rounded-xl px-4 py-3
                    text-sm font-medium
                    transition-colors
                    ${
                      activeSection === link.id
                        ? 'bg-violet-500/10 text-violet-600 dark:text-violet-400'
                        : 'text-slate-600 hover:bg-violet-500/10 dark:text-slate-300'
                    }
                  `}
                >
                  {link.name}
                </a>
              ))}

              <a
                href={personalInfo.resume}
                download
                onClick={() => setMenuOpen(false)}
                className="
                  flex items-center justify-center
                  gap-2 rounded-xl
                  bg-violet-600 px-4 py-3
                  text-sm font-semibold text-white
                "
              >
                <Download size={18} />
                Download Resume
              </a>

            </Container>
          </motion.nav>
        )}
      </AnimatePresence>

    </motion.header>
  )
}

export default Navbar
