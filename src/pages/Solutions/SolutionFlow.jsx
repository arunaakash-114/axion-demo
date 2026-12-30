import { useEffect, useRef, useState } from 'react'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import { solutions } from '../../data/catalog.js'
import { useReducedMotion } from '../../hooks/useMotion.js'
import { siteHref } from '../../routes/sitePaths.js'
import { flow } from './content.js'
import { drawSolutionMap } from './drawSolutionMap.js'
import './solutionFlow.css'

export default function SolutionFlow() {
  const diagram = useRef(null)
  const phase = useRef(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    return drawSolutionMap(diagram.current, phase, paused || reduced)
  }, [paused, reduced])

  return (
    <section className="solutionFlow" aria-labelledby="flowHeading">
      <div className="wrap">
        <div className="mapHeading">
          <div>
            <small>Solution map</small>
            <h2 id="flowHeading">{flow.heading}</h2>
          </div>
          {!reduced && (
            <button type="button" onClick={() => setPaused(value => !value)}
              aria-label={paused ? 'Play map animation' : 'Pause map animation'}>
              <i aria-hidden="true" className={paused ? 'bi bi-play-fill' : 'bi bi-pause-fill'} />
            </button>
          )}
        </div>
        <div className="solutionMap" ref={diagram}>
          <canvas aria-hidden="true" />
          <div className="mapCore">
            <img src={siteHref('/photos/logo/Logo.png')} alt="STM MEXA" />
          </div>
          {solutions.map(({ title, url }) => (
            <Link href={url} key={url} className="mapNode">
              <i aria-hidden="true" className={'mapIcon bi bi-' + flow.icons[url.split('/').pop()]} />
              <span>{title}</span>
              <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
