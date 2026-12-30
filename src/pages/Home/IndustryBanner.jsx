import { useState } from 'react'
import { industries } from './content.js'
import './industryBanner.css'

export default function IndustryBanner() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="wrap industryBanner" aria-label="Industries">
      <div className="industryLabel">Industries</div>
      <div className="industryWindow">
        <div className="industryTrack" data-paused={paused}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {industries.map(({ name, icon }) => (
                <li key={name}>
                  <i className={'bi bi-' + icon} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Resume industry banner' : 'Pause industry banner'}>
        <i className={paused ? 'bi bi-play-fill' : 'bi bi-pause-fill'} aria-hidden="true" />
      </button>
    </section>
  )
}
