import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useMotion.js'

const letterMs = 65
const fadeMs = 130
const holdMs = 4000

export default function TypingHeading({ text }) {
  const heading = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const element = heading.current
    if (reduced || !window.IntersectionObserver || !element.animate) return

    const letters = element.querySelectorAll('span')
    const complete = (letters.length - 1) * letterMs + fadeMs
    const duration = complete + holdMs + 300
    const animations = Array.from(letters, (letter, index) => {
      const start = 200 + index * letterMs
      const animation = letter.animate([
        { opacity: 0, offset: 0 },
        { opacity: 0, offset: start / duration },
        { opacity: 1, offset: (start + fadeMs) / duration },
        { opacity: 1, offset: (duration - 100) / duration },
        { opacity: 0, offset: 1 },
      ], { duration, iterations: Infinity })
      animation.pause()
      return animation
    })

    const observer = new IntersectionObserver(([entry]) => {
      for (const animation of animations) {
        if (entry.intersectionRatio >= 0.5) animation.play()
        else animation.pause()
      }
    }, { threshold: 0.5 })
    observer.observe(element)
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
    }
  }, [text, reduced])

  return (
    <h2 ref={heading} aria-label={text}>
      {Array.from(text, (letter, i) => <span aria-hidden="true" key={i}>{letter}</span>)}
    </h2>
  )
}
