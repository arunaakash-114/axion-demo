import { useEffect, useRef } from 'react'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import { useReducedMotion } from '../../hooks/useMotion.js'
import { downtimeStory } from './content.js'
import './downtimeStory.css'

export default function DowntimeStory() {
  const section = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.IntersectionObserver) return
    const element = section.current
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        element.classList.toggle('inView', entry.isIntersecting)
      }
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      element.classList.remove('inView')
    }
  }, [reduced])

  return (
    <section className="downtimeStory" aria-labelledby="downtimeTitle">
      <svg className="shiftSmoke" viewBox="0 0 1000 450" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="smokeWisps" x="-30%" y="-50%" width="160%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="3" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="175" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <g fill="none" filter="url(#smokeWisps)">
          <path d="M-60 470 Q220 280 400 375 T775 190 T1100 10" stroke="#629cff" strokeWidth="56" opacity=".32" />
          <path d="M-50 450 C360 190 460 590 630 210 S950 90 1090 -30" stroke="#abcfff" strokeWidth="12" opacity=".5" />
          <path d="M200 510 C500 300 650 490 815 265 S990 300 1100 105" stroke="#ff736c" strokeWidth="28" opacity=".35" />
        </g>
      </svg>
      <div className="wrap downtimeLayout">
        <div>
          <small>Downtime example</small>
          <h2 id="downtimeTitle">{downtimeStory.title}</h2>
          <p>{downtimeStory.summary}</p>
          <Link className="more" href="/solutions/downtime">Explore downtime tracking <i className="bi bi-arrow-up-right" /></Link>
        </div>
        <ol ref={section}>
          {downtimeStory.events.map(({ time, label, icon }, index) => (
            <li key={time} style={{ animationDelay: index * 130 + 'ms' }}>
              <i className={'bi bi-' + icon} aria-hidden="true" />
              <time>{time}</time>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
