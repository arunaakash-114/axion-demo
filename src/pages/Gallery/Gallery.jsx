import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useMotion.js'
import { siteHref } from '../../routes/sitePaths.js'
import { items, copy, featuredIds } from './content'
import './gallery.css'

const categories = ['All photos', ...new Set(items.map(item => item.category))]
const featured = featuredIds.map(id => items.find(item => item.id === id)).filter(Boolean)
const photo = item => siteHref('/photos/' + item.id + '.jpg')

function Highlights({ viewerOpen }) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const hero = useRef(null)
  const reduced = useReducedMotion()
  const playing = !paused && !reduced && visible && !viewerOpen

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(hero.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setCurrent((current + 1) % featured.length), 6000)
    return () => clearTimeout(timer)
  }, [playing, current])

  return (
    <div className="galleryHero" ref={hero} data-playing={playing}>
      {featured.map((item, index) => (
        <img key={item.id} src={photo(item)} alt="" data-active={index === current}
          fetchPriority={index === 0 ? 'high' : 'low'} />
      ))}
      <div className="wrap">
        <small>{copy.label}</small>
        <h1>{copy.title}</h1>
        <div className="highlightBar">
          <div className="highlightDots">
            {featured.map((item, index) => (
              <button key={item.id} aria-label={'Feature ' + item.title} aria-pressed={index === current}
                onClick={() => setCurrent(index)} />
            ))}
            {!reduced && <button aria-label={paused ? 'Play highlights' : 'Pause highlights'}
              onClick={() => setPaused(!paused)}>
              <i className={'bi bi-' + (paused ? 'play' : 'pause') + '-fill'} />
            </button>}
          </div>
          <span key={current}>{featured[current]?.title}</span>
        </div>
      </div>
    </div>
  )
}

function Viewer({ photos, initial, onClose }) {
  const dialog = useRef(null)
  const strip = useRef(null)
  const start = useRef(null)
  const [index, setIndex] = useState(initial)
  const selected = photos[index]
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  useEffect(() => {
    const row = strip.current
    const thumb = row.children[index]
    row.scrollTo({ left: thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2,
      behavior: reduced ? 'instant' : 'smooth' })
  }, [index, reduced])

  function move(step) {
    dialog.current.dataset.direction = step > 0 ? 'next' : 'prev'
    setIndex(i => (i + step + photos.length) % photos.length)
  }

  return (
    <dialog ref={dialog} className="gallery-view" aria-label={selected.title}
      onCancel={onClose} onClick={e => { if (e.target === dialog.current) onClose() }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}>
      <div className="viewerBody">
        <div className="viewerHeader">
          <h3 aria-live="polite">{selected.title}</h3>
          <button aria-label="Close photo" onClick={onClose}><i className="bi bi-x-lg" /></button>
        </div>
        <div className="viewerImage" onTouchStart={e => { start.current = e.touches[0] }}
          onTouchEnd={e => {
            if (!start.current) return
            const dx = e.changedTouches[0].clientX - start.current.clientX
            const dy = e.changedTouches[0].clientY - start.current.clientY
            if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1)
            start.current = null
          }}>
          <img key={selected.id} src={photo(selected)} alt={selected.title} />
        </div>
        <div className="viewerStrip" ref={strip}>
          {photos.map((item, i) => <button key={item.id} aria-label={item.title}
            aria-pressed={index === i} onClick={() => move(i - index)}>
            <img src={photo(item)} alt="" />
          </button>)}
        </div>
        <div className="photoControls">
          <button aria-label="Previous photo" onClick={() => move(-1)}><i className="bi bi-arrow-left" /></button>
          <span>{index + 1} / {photos.length}</span>
          <button aria-label="Next photo" onClick={() => move(1)}><i className="bi bi-arrow-right" /></button>
        </div>
      </div>
    </dialog>
  )
}

export default function Gallery() {
  const [category, setCategory] = useState(categories[0])
  const [selected, setSelected] = useState(null)
  const photos = category === categories[0] ? items : items.filter(item => item.category === category)

  return <>
    <Highlights viewerOpen={selected !== null} />
    <section className="wrap photoCollection" aria-label="Photo collection">
      <div className="galleryToolbar">
        <div role="group" aria-label="Filter photos">
          {categories.map(name => (
            <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
        <span role="status">{photos.length} photos</span>
      </div>
      <div className="galleryGrid">
        {items.map(item => (
          <button key={item.id} hidden={!photos.includes(item)} className="gallery" aria-label={item.title}
            aria-haspopup="dialog" onClick={() => setSelected(photos.indexOf(item))}>
            <img src={photo(item)} loading="lazy" alt="" />
            <span className="galleryCaption">
              <span>{item.title}</span><i className="bi bi-arrows-angle-expand" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      {selected !== null && <Viewer photos={photos} initial={selected} onClose={() => setSelected(null)} />}
    </section>
  </>
}
