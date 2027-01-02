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
  netflix: 'Netflix Red',
}

function Navbar({ theme, onCycleTheme }) {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('')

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

  useEffect(() => {
    if (!open) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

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
            className={`theme-toggle theme-${theme}`}
            onClick={onCycleTheme}
            aria-label={`Current theme: ${label}. Click to cycle theme`}
          >
            <span className="theme-dot" aria-hidden="true" />
            <span className="theme-label">{label}</span>
          </button>

          <button
            type="button"
            className={`nav-toggle${open ? ' open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      {open && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  )
}

export default Navbar
