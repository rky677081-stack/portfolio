import { useState } from 'react'
import { personalData } from '../data/portfolioData'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const isBlue = theme === 'blue'

  return (
    <header className="navbar">
      <nav className="nav container">
        <a href="#home" className="nav-logo" onClick={() => setOpen(false)}>
          {personalData.firstName}
          <span className="nav-logo-accent">.dev</span>
        </a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className={`theme-toggle${isBlue ? ' is-blue' : ''}`}
            onClick={onToggleTheme}
            aria-pressed={isBlue}
            aria-label={isBlue ? 'Switch to orange theme' : 'Switch to blue theme'}
          >
            <span className="theme-track" aria-hidden="true">
              <span className="theme-thumb" />
            </span>
            <span className="theme-label">{isBlue ? 'Blue' : 'Orange'}</span>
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
