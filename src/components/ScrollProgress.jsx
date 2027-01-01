import { useEffect, useRef } from 'react'

function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    let ticking = false
    let scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

    const measure = () => {
      scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    }

    const update = () => {
      ticking = false
      if (!barRef.current) return
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable))
      barRef.current.style.transform = `scaleX(${ratio})`
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    const onResize = () => {
      measure()
      onScroll()
    }

    const resizeObserver =
      'ResizeObserver' in window ? new ResizeObserver(measure) : null
    resizeObserver?.observe(document.body)

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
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
