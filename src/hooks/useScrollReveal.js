import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const sections = document.querySelectorAll('main > section:not(#home)')

    sections.forEach((sec, index) => {
      sec.classList.add('page-slide', index % 2 === 0 ? 'page-slide-left' : 'page-slide-right')
    })

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((el) => el.classList.add('reveal-visible'))
      sections.forEach((sec) => sec.classList.add('page-slide-in'))
      return
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('reveal-visible', entry.isIntersecting)
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('page-slide-in', entry.isIntersecting)
        })
      },
      { threshold: 0.04, rootMargin: '0px 0px -30px 0px' }
    )

    elements.forEach((el) => revealObserver.observe(el))
    sections.forEach((sec) => sectionObserver.observe(sec))

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])
}
