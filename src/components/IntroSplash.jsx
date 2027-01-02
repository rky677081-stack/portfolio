import { useEffect, useState } from 'react'
import './IntroSplash.css'

const LETTERS = ['R', 'A', 'V', 'I']

function IntroSplash() {
  const [phase, setPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done'
    }
    return 'play'
  })

  useEffect(() => {
    if (phase === 'done') return

    const exitTimer = window.setTimeout(() => setPhase('exit'), 1950)
    const doneTimer = window.setTimeout(() => setPhase('done'), 2550)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [phase === 'done'])

  if (phase === 'done') return null

  return (
    <div
      className={`intro-splash${phase === 'exit' ? ' is-exiting' : ''}`}
      onClick={() => setPhase('exit')}
      role="presentation"
      aria-hidden="true"
    >
      <div className="intro-stage">
        <div className="intro-glow" />
        <div className="intro-wordmark">
          {LETTERS.map((letter, idx) => (
            <span
              key={letter}
              className="intro-letter"
              style={{ animationDelay: `${idx * 110}ms` }}
            >
              {letter}
            </span>
          ))}
        </div>
        <div className="intro-sweep" />
        <p className="intro-sub">.DEV · SOFTWARE DEVELOPER</p>
      </div>
      <span className="intro-skip">Tap to skip</span>
    </div>
  )
}

export default IntroSplash
