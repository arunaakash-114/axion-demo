import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useMotion.js'
import { siteHref } from '../../routes/sitePaths.js'
import './scrollStory.css'

export default function ScrollStory({ story }) {
  const { id, label, frames } = story
  const track = useRef(null)
  const pin = useRef(null)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const container = track.current
    const panel = pin.current
    let pending
    function update() {
      pending = null
      const top = parseFloat(getComputedStyle(panel).top)
      const travel = container.offsetHeight - panel.offsetHeight
      if (!travel) return
      const progress = (top - container.getBoundingClientRect().top) / travel
      const index = Math.floor(progress * frames.length)
      setActive(Math.max(0, Math.min(frames.length - 1, index)))
    }
    function schedule() {
      if (pending == null) pending = requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(container)
    resize.observe(panel)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
    return () => {
      resize.disconnect()
      cancelAnimationFrame(pending)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [frames.length, reduced])

  return (
    <section ref={track} className={'scrollStory ' + id} aria-label={label}>
      <div className="storyPin wrap" ref={pin}>
        <div className="storyLabel">
          <small>{label}</small>
          <span>Example run</span>
        </div>
        <div className="storyStage">
          {frames.map(({ photo, title, text, metric, unit }, index) => (
            <div key={title} className="storyFrame" data-position={Math.sign(index - active)}>
              <div className="storyVisual">
                <img src={siteHref('/photos/' + photo + '.jpg')} loading="lazy" alt="" />
                <div><strong>{metric}</strong>{unit}</div>
              </div>
              <div className="storyCopy">
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
