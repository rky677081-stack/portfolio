import { useState } from 'react'
import { personalData } from '../data/portfolioData'
import photo from '../assets/ravi.png'
import cartoon from '../assets/ravi-cartoon.png'

function Hero() {
  const [showCartoon, setShowCartoon] = useState(false)

  const cardFaces = [
    { faceClass: 'id-face-front', src: photo, alt: 'Ravi Yadav' },
    { faceClass: 'id-face-back', src: cartoon, alt: 'Ravi Yadav, cartoon version' },
  ]

  return (
    <section id="home" className="hero section">
      <div className="hero-content container">
        <div className="hero-text">
          <p className="hero-greeting">Hi, my name is</p>
          <h1 className="hero-name">{personalData.name}.</h1>
          <h2 className="hero-role">I&apos;m a {personalData.role}.</h2>
          <p className="hero-tagline">{personalData.tagline}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Get in Touch
            </a>
          </div>
        </div>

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
                    <img className="id-img" src={face.src} alt={face.alt} />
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
    </section>
  )
}

export default Hero
