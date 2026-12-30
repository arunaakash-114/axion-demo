import { useEffect, useId, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useMotion.js'
import Machinery from './Machinery.jsx'
import { animateLine } from './animateLine.js'
import './conveyor.css'

const stages = [
  ['Raw Material Input', 'A magazine feeder releases one metal blank at a time onto the belt.'],
  ['Material Processing', 'The press forms the blank into a housing with mounting holes.'],
  ['Production & Assembly', 'The robot lifts the housing, fits a drive unit and places the assembly back on the belt.'],
  ['Quality Inspection', 'An optical scanner checks the assembly. A green signal marks a pass.'],
  ['Packaging', 'The packing head encloses the inspected unit in a carton and seals it for shipment.'],
  ['Finished Product Dispatch', 'Sealed cartons move into the loading bay for collection by truck.'],
]

export default function Conveyor() {
  const root = useRef(null)
  const viewport = useRef(null)
  const touchStart = useRef(null)
  const clock = useRef(0)
  const reduced = useReducedMotion()
  const [play, setPlay] = useState(null)
  const [speed, setSpeed] = useState(1)
  const [stage, setStage] = useState(0)
  const [manual, setManual] = useState(false)
  const [visible, setVisible] = useState(false)
  const [restart, setRestart] = useState(0)
  const info = useId()
  const playing = play?.preference === reduced ? play.value : !reduced
  const running = playing && visible

  function changePlayback(value) {
    setPlay({ preference: reduced, value })
  }

  useEffect(() => {
    const element = root.current
    let onScreen = false
    function update() { setVisible(onScreen && !document.hidden) }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  useEffect(() => {
    const line = animateLine(root.current)
    line(clock.current)
    if (!running) return
    let frame
    let last
    function tick(now) {
      const delta = last == null ? 0 : Math.min(now - last, 80)
      last = now
      clock.current = (clock.current + delta * speed) % 30000
      line(clock.current)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, speed, restart])

  function showStage(index) {
    touchStart.current = null
    setManual(true)
    setStage(index)
  }

  useEffect(() => {
    if (!running || manual) return
    const timer = setInterval(() => setStage(i => (i + 1) % stages.length), 4000 / speed)
    return () => clearInterval(timer)
  }, [running, manual, speed, restart])

  useEffect(() => {
    const view = viewport.current
    function align() {
      const width = view.scrollWidth / stages.length
      const left = stage * width
      if (left >= view.scrollLeft - 1 && left + width <= view.scrollLeft + view.clientWidth + 1) return
      view.scrollTo({
        left: left < view.scrollLeft ? left : left + width - view.clientWidth,
        behavior: reduced ? 'instant' : 'smooth',
      })
    }
    align()
    window.addEventListener('resize', align)
    return () => window.removeEventListener('resize', align)
  }, [stage, reduced, restart])

  useEffect(() => {
    const view = viewport.current
    let timer
    function onScroll() {
      if (touchStart.current == null || Math.abs(view.scrollLeft - touchStart.current) < 4) return
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (touchStart.current == null) return
        const width = view.scrollWidth / stages.length
        const first = Math.round(view.scrollLeft / width)
        const last = Math.round((view.scrollLeft + view.clientWidth) / width) - 1
        touchStart.current = null
        setStage(current => Math.max(first, Math.min(last, current)))
        setManual(true)
      }, 150)
    }
    view.addEventListener('scroll', onScroll)
    return () => {
      clearTimeout(timer)
      view.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section className="wrap conveyor" ref={root} aria-label="Manufacturing process"
      data-running={running} style={{ '--flow-time': 1.2 / speed + 's' }}>
      <small>Manufacturing process</small>
      <div className="lineHeader">
        <h2>From raw material to dispatch</h2>
        <div className="lineControls">
          <button type="button" onClick={() => changePlayback(!playing)}>
            <i aria-hidden="true" className={playing ? 'bi bi-pause-fill' : 'bi bi-play-fill'} />
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" aria-label="Restart conveyor" title="Restart conveyor" onClick={() => {
            clock.current = 0
            setRestart(n => n + 1)
            changePlayback(true)
            setManual(false)
            setStage(0)
          }}><i className="bi bi-arrow-counterclockwise" /></button>
          <label>Speed
            <select aria-label="Conveyor speed" value={speed} onChange={e => setSpeed(Number(e.target.value))}>
              {[0.5, 1, 1.5, 2].map(value => <option key={value} value={value}>{value}×</option>)}
            </select>
          </label>
        </div>
      </div>
      <div className="linePanel">
        <div className="lineViewport" ref={viewport}
          onTouchStart={e => { touchStart.current = e.currentTarget.scrollLeft }}
          onTouchEnd={e => {
            if (Math.abs(e.currentTarget.scrollLeft - touchStart.current) < 4) touchStart.current = null
          }}>
          <div className="lineDiagram">
            <Machinery />
            <div className="lineStages">
              {stages.map(([name], i) => (
                <button key={name} type="button" aria-describedby={stage === i ? info : undefined}
                  aria-pressed={stage === i} title={stages[i][1]} onClick={() => showStage(i)}>
                  <span className="lineNumber">0{i + 1}<span className="lineLamp" /></span>
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="lineInfo">
          <div id={info}><strong>{stages[stage][0]}</strong> {stages[stage][1]}</div>
          <div className="lineSteps">
            <span className="lineCount">Stage {stage + 1} of {stages.length}</span>
            {manual && <button type="button" aria-label="Resume automatic stages" title="Resume automatic stages"
              onClick={() => { setManual(false); changePlayback(true) }}>Auto</button>}
            {[-1, 1].map(step => <button key={step} type="button" disabled={!stages[stage + step]}
              aria-label={step < 0 ? 'Previous machine' : 'Next machine'}
              onClick={() => showStage(stage + step)}>
              <i className={'bi bi-arrow-' + (step < 0 ? 'left' : 'right')} />
            </button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
