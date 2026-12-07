import { useState } from 'react'
import { personalData } from '../data/portfolioData'
import photo from '../assets/ravi.png'
import cartoon from '../assets/ravi-cartoon.png'

function Hero() {
  const [showCartoon, setShowCartoon] = useState(false)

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

        <button
          type="button"
          className={`hero-avatar${showCartoon ? ' is-flipped' : ''}`}
          onClick={() => setShowCartoon((v) => !v)}
          aria-pressed={showCartoon}
          aria-label={showCartoon ? 'Show my photo' : 'Show my cartoon version'}
        >
          <span className="avatar-ring avatar-ring-outer" aria-hidden="true" />
          <span className="avatar-ring avatar-ring-inner" aria-hidden="true" />
          <span className="avatar-flip">
            <img className="avatar-img avatar-front" src={photo} alt="Ravi Yadav" />
            <img
              className="avatar-img avatar-back"
              src={cartoon}
              alt="Ravi Yadav, cartoon version"
            />
          </span>
        </button>
      </div>
    </section>
  )
}

export default Hero
