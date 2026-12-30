import { slides } from './content'
import IndustryBanner from './IndustryBanner.jsx'
import Conveyor from '../../components/Conveyor/Conveyor.jsx'
import ScrollStory from './ScrollStory.jsx'
import EnergyStory from './EnergyStory.jsx'
import { quality, energy } from './scrollStories.js'
import {Words, WaveField} from '../../animations/Kinetics.jsx'
import {useReducedMotion} from '../../hooks/useMotion.js'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import { Teams, FieldStories } from './HomeSections'
import { useEffect, useState } from 'react'
import { SolutionShowcase, Photo } from '../../components/common/Layout/Layout.jsx'

function Readout({uptime}){
  return <div className="readout">
    <div className="d-flex align-items-center gap-2"><i className="bi bi-activity"/>Shift overview<span className="ms-auto">Demo</span></div>
    <div className="metrics"><div><strong>{uptime}%</strong><div>Machine uptime</div></div>
      <div className="spark" aria-hidden="true">
        {[38,50,62,43,73,60,75,59,78,91,70,83,74,96].map((height,i)=>
          <b key={i} style={{height:height+'%',animationDelay:i*35+'ms'}}/>)}
      </div>
    </div>
  </div>
}

export default function Home(){
  const [current,setCurrent]=useState(0)
  const reduced=useReducedMotion()
  const [manualPause,setPaused]=useState(null)
  const paused=manualPause?.preference===reduced ? manualPause.value : reduced
  useEffect(() => {
    if(paused) return
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 5000)
    return () => clearTimeout(timer)
  }, [current,paused])
  const {id,headline,accent,text,cta,href,uptime,effect}=slides[current]
  return <>
    <div className="hero">
      <WaveField color="#ffffff" key={effect} effect={effect}/>
      <WaveField color="#ffffff"/>
      <Photo id={id} key={id} fetchPriority="high"/>
      <div className="wrap">
        <div aria-live="off" className="slide" key={current}>
          <small>Industrial IoT solutions</small>
          <h1><Words>{headline}</Words><br/><em><Words offset={3}>{accent}</Words></em></h1>
          <p>{text}</p>
          <div className="d-flex flex-wrap gap-3">
            <Link className="primary" href={href}>{cta}<i className="bi bi-arrow-right"/></Link>
            <Link className="secondary" href="/about-us">About STM MEXA<i className="bi bi-arrow-up-right"/></Link>
          </div>
        </div>
        <Readout key={uptime} uptime={uptime}/>
        <div className="controls d-flex align-items-center">
          {[-1,1].map(d=><button key={d} aria-label={d===1?'Next slide':'Previous slide'} onClick={()=>setCurrent((current + d + slides.length) % slides.length)}>
            <i className={'bi bi-arrow-'+(d===1?'right':'left')}/></button>)}
          <span className="ms-3">0{current+1}</span>
          <div className="ticks" data-paused={paused}>{slides.map(({id: key},i)=><button key={key} aria-label={'Show slide '+(i+1)} aria-pressed={i===current} onClick={()=>setCurrent(i)}/>)}</div>
          <span>03</span>
          <button className="playControl" aria-label={paused?'Play slides':'Pause slides'} onClick={()=>setPaused({preference:reduced,value:!paused})}>
            <i className={paused?'bi bi-play-fill':'bi bi-pause-fill'}/>
          </button>
        </div>
      </div>
    </div>
    <IndustryBanner />
    <section className="wrap homeSolutions" aria-labelledby="solutions-heading"><small>Our Solutions</small>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-2">
        <h2 id="solutions-heading" className="m-0">Connected manufacturing</h2>
        <Link className="more" href="/solutions">View all solutions <i className="bi bi-arrow-right"/></Link>
      </div><SolutionShowcase/>
    </section>
    <Teams/>
    <Conveyor />
    <ScrollStory story={quality} />
    <div className="feature"><section className="wrap"><div className="row align-items-center gx-4 gy-4">
      <div className="col-lg-6"><div className="returnVisual"><Photo id={3862618} className="img-fluid" loading="lazy" alt="Engineers reviewing factory equipment"/><WaveField color="#ffffff" effect="growth"/></div></div>
      <div className="col-lg-6"><small>ROI Calculator</small><h2>What is an hour of uptime worth?</h2>
      <p>Estimate the first-year return from recovering lost production hours.</p><Link className="primary" href="/solutions/roi-calculator">Calculate ROI →</Link></div>
    </div></section></div>
    <FieldStories/>
    <EnergyStory story={energy} />
  </>
}
