
import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(
      'portfolio-theme'
    )

    if (
      savedTheme === 'dark' ||
      savedTheme === 'light'
    ) {
      return savedTheme
    }

    return 'dark'
  })

  useEffect(() => {
    const root = document.documentElement

    root.classList.toggle(
      'dark',
      theme === 'dark'
    )

    localStorage.setItem(
      'portfolio-theme',
      theme
    )

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    )

    if (themeColor) {
      themeColor.setAttribute(
        'content',
        theme === 'dark'
          ? '#020617'
          : '#f8fafc'
      )
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === 'dark'
        ? 'light'
        : 'dark'
    )
  }

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider
