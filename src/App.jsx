import { useEffect, useState } from 'react'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import { useScrollReveal } from './hooks/useScrollReveal'

function App() {
  useScrollReveal()
  const [theme, setTheme] = useState(() =>
    localStorage.getItem('portfolio-theme') === 'blue' ? 'blue' : 'orange'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'orange' ? 'blue' : 'orange'))
  }

  return (
    <div className="app">
      <Background theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer theme={theme} />
      <CursorGlow />
    </div>
  )
}

export default App
