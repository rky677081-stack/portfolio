import { useEffect, useRef } from 'react'

function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let ticking = false

    const update = () => {
      ticking = false
      if (!barRef.current) return
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      barRef.current.style.transform = `scaleX(${ratio})`
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div id="scroll-progress" aria-hidden="true">
      <div
        className="scroll-progress-bar"
        ref={barRef}
        style={{ width: '100%', transformOrigin: 'left center', transform: 'scaleX(0)' }}
      />
    </div>
  )
}

export default ScrollProgress
