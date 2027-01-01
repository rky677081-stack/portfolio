import { useEffect, useState } from 'react'

const dockItems = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
  },
  {
    id: 'about',
    label: 'About',
    href: '#about',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    id: 'experience',
    label: 'Experience',
    href: '#experience',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '#projects',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'skills',
    label: 'Skills',
    href: '#skills',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    id: 'certifications',
    label: 'Certifications',
    href: '#certifications',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="8" r="5" />
        <path d="M15.5 12.2L17 21l-5-2.8L7 21l1.5-8.8" />
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 6l-10 7L2 6" />
      </svg>
    ),
  },
  {
    id: 'message',
    label: 'Message',
    href: '#message',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
]

function FloatingDock({ theme, onCycleTheme }) {
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    if (!('IntersectionObserver' in window) || sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="floating-dock" aria-label="Quick navigation dock">
      {dockItems.map((item) => {
        const isActive = activeId === item.id
        return (
          <a
            key={item.id}
            href={item.href}
            className={`dock-item${isActive ? ' is-active' : ''}`}
            aria-label={item.label}
            aria-current={isActive ? 'true' : undefined}
            data-label={item.label}
          >
            {item.icon}
          </a>
        )
      })}
      <span className="dock-divider" aria-hidden="true" />
      <button
        type="button"
        className="dock-item dock-theme-btn"
        onClick={onCycleTheme}
        aria-label={`Switch theme (current: ${theme})`}
        data-label={`Theme: ${theme}`}
      >
        <span className="dock-theme-dot" aria-hidden="true" />
      </button>
    </nav>
  )
}

export default FloatingDock
