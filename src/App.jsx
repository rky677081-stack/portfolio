import { useEffect, useState } from 'react'
import Background from './components/Background'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import MessageForm from './components/MessageForm'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'
import CursorGlow from './components/CursorGlow'
import { useScrollReveal } from './hooks/useScrollReveal'

const THEMES = ['orange', 'cyan', 'purple', 'emerald']
const THEME_META_COLORS = {
  orange: '#120d0a',
  cyan: '#050510',
  purple: '#070412',
  emerald: '#040b0d',
}

function App() {
  useScrollReveal()
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return THEMES.includes(saved) ? saved : 'orange'
  })
  const [mode, setMode] = useState(() =>
    localStorage.getItem('portfolio-mode') === 'light' ? 'light' : 'dark'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.mode = mode
    localStorage.setItem('portfolio-theme', theme)
    localStorage.setItem('portfolio-mode', mode)
    const meta = document.getElementById('theme-color-meta')
    if (meta) {
      meta.setAttribute(
        'content',
        mode === 'light' ? '#f6f8fc' : THEME_META_COLORS[theme] ?? '#050510'
      )
    }
  }, [theme, mode])

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (coarse) return

    const handleMove = (event) => {
      const card = event.target.closest(
        '.experience-card, .project-card, .skill-card, .certification-card, .contact-box, .resume-card'
      )
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }

    document.addEventListener('pointermove', handleMove, { passive: true })
    return () => document.removeEventListener('pointermove', handleMove)
  }, [])

  const cycleTheme = () => {
    setTheme((prev) => THEMES[(THEMES.indexOf(prev) + 1) % THEMES.length])
  }

  const toggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="app">
      <Background theme={theme} mode={mode} />
      <ScrollProgress />
      <Navbar
        theme={theme}
        mode={mode}
        onCycleTheme={cycleTheme}
        onToggleMode={toggleMode}
      />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
        <MessageForm />
      </main>
      <Footer theme={theme} />
      <ChatWidget />
      <CursorGlow />
    </div>
  )
}

export default App
