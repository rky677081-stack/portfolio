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
          className="hero-avatar"
          onClick={() => setShowCartoon((prev) => !prev)}
          aria-label={showCartoon ? 'Show my photo' : 'Show cartoon version'}
          aria-pressed={showCartoon}
        >
          <img
            src={photo}
            alt="Ravi Yadav"
            className={showCartoon ? 'avatar-img is-hidden' : 'avatar-img'}
          />
          <img
            src={cartoon}
            alt="Cartoon version of Ravi Yadav"
            className={
              showCartoon ? 'avatar-img avatar-cartoon is-visible' : 'avatar-img avatar-cartoon'
            }
          />
        </button>
      </div>
    </section>
  )
}

export default Hero
