import { siteHref } from '../../routes/sitePaths.js'
import './energyStory.css'

export default function EnergyStory({ story }) {
  return (
    <section className="energyStory" aria-labelledby="energyHeading">
      <div className="wrap">
        <small>Example run</small>
        <h2 id="energyHeading">{story.label}</h2>
        <div className="energyGrid">
          {story.frames.map(({ title, photo, metric, unit, text }) => (
            <article className="energyCard" key={title}>
              <div className="energyPhoto">
                <img src={siteHref('/photos/' + photo + '.jpg')} loading="lazy" alt="" />
                <div><strong>{metric}</strong>{unit}</div>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
