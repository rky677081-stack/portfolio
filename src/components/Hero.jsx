import { useEffect, useState } from 'react'
import { heroStats, personalData } from '../data/portfolioData'
import AnimatedStat from './AnimatedStat'
import photo from '../assets/ravi.png'
import cartoon from '../assets/ravi-cartoon.png'

const typingPhrases = [
  `I'm a Software Developer.`,
  `I'm a Freelancer.`,
  'I build full-stack web apps & APIs.',
  'I work with Python, Odoo & React.',
]

function Hero() {
  const [showCartoon, setShowCartoon] = useState(false)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayText, setDisplayText] = useState(typingPhrases[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setDisplayText(typingPhrases[0])
      return
    }

    const current = typingPhrases[phraseIndex]
    let delay = isDeleting ? 35 : 65

    if (!isDeleting && displayText === current) {
      delay = 1800
    } else if (isDeleting && displayText === '') {
      delay = 320
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText === current) {
        setIsDeleting(true)
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false)
        setPhraseIndex((prev) => (prev + 1) % typingPhrases.length)
      } else {
        setDisplayText((prev) =>
          isDeleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
        )
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [displayText, isDeleting, phraseIndex])

  const cardFaces = [
    { faceClass: 'id-face-front', src: photo, alt: 'Ravi Yadav' },
    { faceClass: 'id-face-back', src: cartoon, alt: 'Ravi Yadav, cartoon version' },
  ]

  return (
    <section id="home" className="hero section">
      <div className="hero-content container">
        <div className="hero-text">
          <div className="availability-badge">
            <span className="availability-dot" aria-hidden="true" />
            <span>{personalData.availability}</span>
          </div>
          <p className="hero-greeting">Hi, my name is</p>
          <h1 className="hero-name hero-name-gradient">{personalData.name}.</h1>
          <h2 className="hero-role" aria-label={`I'm a ${personalData.role}.`}>
            <span>{displayText}</span>
            <span className="typing-caret" aria-hidden="true">|</span>
          </h2>
          <p className="hero-tagline">{personalData.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-magnetic">
              View Projects
            </a>
            <a
              href={personalData.resumeUrl}
              download="Ravi_Yadav_Resume_OnePage.pdf"
              className="btn btn-outline btn-magnetic"
            >
              Download CV
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hero-social-pill"
              aria-label="GitHub profile"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hero-social-pill"
              aria-label="LinkedIn profile"
            >
              <svg className="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a href="#contact" className="hero-social-pill" aria-label="Go to Contact section">
              <span>Get in Touch →</span>
            </a>
          </div>

          <div className="hero-stats">
            {heroStats.map((stat) => (
              <AnimatedStat key={stat.label} {...stat} />
            ))}
          </div>
        </div>

        <div className="id-stage">
          <div className="id-badge-wrap">
            <div className="id-lanyard" aria-hidden="true">
              <div className="id-ribbons">
                <span className="id-ribbon id-ribbon-left" />
                <span className="id-ribbon id-ribbon-right" />
              </div>
              <span className="id-clip" />
            </div>
            <button
              type="button"
              className={`id-card${showCartoon ? ' is-flipped' : ''}`}
              onClick={() => setShowCartoon((v) => !v)}
              aria-pressed={showCartoon}
              aria-label={showCartoon ? 'Show my photo' : 'Show my cartoon version'}
            >
              <span className="id-card-inner">
                {cardFaces.map((face) => (
                  <span key={face.faceClass} className={`id-face ${face.faceClass}`}>
                    <span className="id-strip" aria-hidden="true">
                      <span className="id-dot" />
                      <span className="id-dot" />
                      <span className="id-dot" />
                      <span className="id-strip-label">PORTFOLIO ID</span>
                    </span>

                    <span className="id-photo">
                      <span className="id-photo-ring-wrap">
                        <span className="id-photo-ring id-photo-ring-outer" aria-hidden="true" />
                        <span className="id-photo-ring id-photo-ring-inner" aria-hidden="true" />
                        <img className="id-img" src={face.src} alt={face.alt} />
                      </span>
                      <span className="id-chip" aria-hidden="true" />
                    </span>

                    <span className="id-meta">
                      <span className="id-name">{personalData.name}</span>
                      <span className="id-role">{personalData.role}</span>
                      <span className="id-number" aria-hidden="true">ID · RY-2026</span>
                      <span className="id-barcode" aria-hidden="true" />
                    </span>
                  </span>
                ))}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
