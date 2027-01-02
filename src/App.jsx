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
import FloatingDock from './components/FloatingDock'
import CursorGlow from './components/CursorGlow'
import IntroSplash from './components/IntroSplash'
import { useScrollReveal } from './hooks/useScrollReveal'

const THEMES = ['orange', 'cyan', 'purple', 'emerald', 'netflix']
const THEME_META_COLORS = {
  orange: '#120d0a',
  cyan: '#050510',
  purple: '#070412',
  emerald: '#040b0d',
  netflix: '#0a0203',
}

function App() {
  useScrollReveal()
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return THEMES.includes(saved) ? saved : 'orange'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
    const meta = document.getElementById('theme-color-meta')
    if (meta) {
      meta.setAttribute('content', THEME_META_COLORS[theme] ?? '#050510')
    }
  }, [theme])

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (coarse || reducedMotion) return

    let activeCard = null
    let activeBtn = null
    let pendingEvent = null
    let frame = 0

    const clearCard = (card) => {
      if (!card) return
      card.style.removeProperty('--rx')
      card.style.removeProperty('--ry')
    }

    const clearBtn = (btn) => {
      if (!btn) return
      btn.style.removeProperty('--mag-x')
      btn.style.removeProperty('--mag-y')
    }

    const flushMove = () => {
      frame = 0
      const event = pendingEvent
      if (!event) return

      // Spotlight sheen + subtle 3D tilt on cards
      const card = event.target.closest(
        '.glass-card, .experience-card, .project-card, .skill-category-card, .certification-card, .contact-box, .resume-card'
      )
      if (activeCard && activeCard !== card) clearCard(activeCard)
      activeCard = card

      if (card) {
        const rect = card.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        card.style.setProperty('--mx', `${x}px`)
        card.style.setProperty('--my', `${y}px`)

        if (card.classList.contains('project-card') || card.classList.contains('certification-card')) {
          const rx = ((y / rect.height) - 0.5) * -5
          const ry = ((x / rect.width) - 0.5) * 5
          card.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
          card.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
        }
      }

      // Magnetic button pull
      const btn = event.target.closest('.btn-magnetic')
      if (activeBtn && activeBtn !== btn) clearBtn(activeBtn)
      activeBtn = btn

      if (btn) {
        const rect = btn.getBoundingClientRect()
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.18
        btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`)
        btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`)
      }
    }

    const handleMove = (event) => {
      pendingEvent = event
      if (!frame) {
        frame = requestAnimationFrame(flushMove)
      }
    }

    const handleLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      pendingEvent = null
      clearCard(activeCard)
      clearBtn(activeBtn)
      activeCard = null
      activeBtn = null
    }

    document.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('pointerleave', handleLeave)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', handleMove)
      document.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  const cycleTheme = () => {
    setTheme((prev) => THEMES[(THEMES.indexOf(prev) + 1) % THEMES.length])
  }

  return (
    <div className="app">
      <IntroSplash />
      <Background theme={theme} />
      <ScrollProgress />
      <Navbar theme={theme} onCycleTheme={cycleTheme} />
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
      <FloatingDock theme={theme} onCycleTheme={cycleTheme} />
      <ChatWidget />
      <CursorGlow />
    </div>
  )
}

export default App
