import { useEffect, useRef, useState } from 'react'
import { contact } from '../../../pages/ContactUs/contact.js'
import { useReducedMotion } from '../../../hooks/useMotion.js'
import './floatingActions.css'

export default function FloatingActions({ children }) {
  const ring = useRef(null)
  const [direction, setDirection] = useState('bottom')
  const reduced = useReducedMotion()

  useEffect(() => {
    const page = document.documentElement
    let frame
    function update() {
      frame = null
      const distance = page.scrollHeight - page.clientHeight
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      ring.current.style.strokeDashoffset = 100 * (1 - progress)
      setDirection(distance <= 1 ? null : progress >= 0.5 ? 'top' : 'bottom')
    }
    function schedule() {
      if (frame == null) frame = requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  const label = 'Scroll to ' + direction
  return (
    <div className="floatingActions">
      {children}
      <a className="whatsappAction" href={'https://wa.me/' + contact.whatsapp}
        target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
        <i className="bi bi-whatsapp" aria-hidden="true" />
      </a>
      <button className="scrollAction" type="button" hidden={!direction}
        data-direction={direction} aria-label={label} title={label}
        onClick={() => window.scrollTo({
          top: direction === 'top' ? 0 : document.documentElement.scrollHeight,
          behavior: reduced ? 'instant' : 'smooth',
        })}>
        <svg viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="26" />
          <circle ref={ring} cx="28" cy="28" r="26" pathLength="100" />
        </svg>
        <i className="bi bi-arrow-down" aria-hidden="true" />
      </button>
    </div>
  )
}
