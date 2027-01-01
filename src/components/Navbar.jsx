import { useEffect, useState } from 'react'
import { personalData } from '../data/portfolioData'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
  { label: 'Message', href: '#message' },
]

const themeLabels = {
  orange: 'Orange',
  cyan: 'Cyan',
  purple: 'Purple',
  emerald: 'Emerald',
}

function Navbar({ theme, mode = 'dark', onCycleTheme, onToggleMode }) {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const isLight = mode === 'light'

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    if (!('IntersectionObserver' in window) || sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const label = themeLabels[theme] ?? 'Orange'

  return (
    <header className="navbar">
      <nav className="nav container">
        <a href="#home" className="nav-logo" onClick={() => setOpen(false)}>
          {personalData.firstName}
          <span className="nav-logo-accent">.dev</span>
        </a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map((link) => {
            const isActive = activeId && link.href === `#${activeId}`
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={isActive ? 'is-active' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="mode-toggle"
            onClick={onToggleMode}
            aria-pressed={isLight}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {isLight ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className={`theme-toggle theme-${theme}`}
            onClick={onCycleTheme}
            aria-label={`Current theme: ${label}. Click to cycle theme`}
          >
            <span className="theme-dot" aria-hidden="true" />
            <span className="theme-label">{label}</span>
          </button>

          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
