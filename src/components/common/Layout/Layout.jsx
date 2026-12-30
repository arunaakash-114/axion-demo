import {Words, WaveField} from '../../../animations/Kinetics.jsx'
import Signal from '../../../animations/Signal.jsx'
import { Link } from '../Navigation/navigation.jsx'
import { sitePath, siteHref } from '../../../routes/sitePaths.js'
import { useState } from 'react'
import './solutions.css'
import { solutions } from '../../../data/catalog.js'

const photos = [1108101,256297,3846554,236722,2760243,3862618,4483610,257700]
const icons = ['tools','bar-chart-line','file-earmark-arrow-up','lightning-charge','stopwatch','speedometer2','phone','calculator']

export function Photo({id,alt='',...props}){
  return <img {...props} alt={alt}
    src={`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`}
    onError={({currentTarget:img})=>{
      if(!img.src.includes('/photos/'+id+'.jpg')) img.src=siteHref('/photos/'+id+'.jpg')
    }}/>
}

const overlays={'About Us':'network',Gallery:'scanner','Help Center':'radar'}
const covers={"Getting Started":3862135,"Site Map":4483608,"Page not found":209251,"Gallery":2760243,"Help Center":3846554,"Blogs":1108101,"Solutions":256297,"Contact Us":3862618,"About Us":3862618}
const headings=["Plan service around actual use","See where output falls behind","Keep revisions in sync","Trace energy use to each job","Understand every stop","Put the next action in view","Stay connected across the plant"]

export function Page({title,intro,children}){
  const index=solutions.findIndex(s=>s.url===sitePath)
  return <>
    <div className="banner">
      <div className='cover'><Photo id={photos[index] || covers[title]}/>
        {overlays[title] && <WaveField effect={overlays[title]}/>}
        {index>=0 && index<7 && <Signal index={index} example={examples[index]}/>}</div>
      <div className="wrap">
        {intro && <small><Link href="/">Home</Link> / {index>=0?<Link href="/solutions">Solutions</Link>:title}</small>}
        <h1><Words>{title}</Words></h1>{intro && <p>{intro}</p>}
      </div>
    </div>
    <section className="wrap content">
      {index>=0 && index!==7 ? <div className="row gy-4">
        <div className="col-lg-8"><small>How it works</small><h2>{headings[index]}</h2>{children}</div>
        <div className="col-lg-4"><div className="panel"><h3>Plan your setup</h3>
          <p>Discuss your machines, shift patterns and reporting needs with our team.</p>
          <Link className="primary" href="/contact-us">Contact Us ↗</Link></div></div>
      </div>:children}
    </section>
  </>
}

const examples = [
  ['Next service', '80 h remaining', 'CNC mill 01', '420 / 500 h'],
  ['Shift output', '224 good parts', 'Line 02', 'Target 240'],
  ['Program transfer', 'Revision 04', 'Lathe 03', 'Received'],
  ['Energy intensity', '2.0 kWh / part', 'Batch A', '180 parts'],
  ['Downtime', '35 min', 'Material wait', '7 stops'],
  ['Work order 417', '460 accepted', 'Shift B', 'Target 500'],
  ['Material alert', 'Acknowledged', 'Cell B', '09:42'],
  ['First-year ROI', '140%', 'Recovered time', '10 h / month']
]

export function SolutionShowcase({start=0, heading: Heading='h3'}){
  const [selected, select] = useState(start)
  return <div className="showcase">
    {solutions.slice(start,start+4).map(({title,description,url},offset)=>{
      const i=start+offset
      const active=i===selected
      const [label,value,asset,status]=examples[i]
      return <div className="solutionRow" key={url}>
        <div className="solutionLine">
          <Heading>
            <button type="button" aria-expanded={active} aria-controls={'preview-'+i}
              aria-disabled={active} onClick={event=>{
                if(active) return
                const row=event.currentTarget.closest(".solutionRow")
                select(i)
                if(window.matchMedia("(max-width: 900px)").matches){
                  requestAnimationFrame(()=>row.scrollIntoView({block:"nearest",behavior:"instant"}))
                }
              }}>
              <i className={'bi bi-'+icons[i]} aria-hidden="true"/>
              {title}
            </button>
          </Heading>
          <Link href={url} aria-label={'Open '+title}><i className="bi bi-arrow-up-right" aria-hidden="true"/></Link>
        </div>
        <div id={'preview-'+i} hidden={!active}>
          <div className="solutionCopy">
            <p>{description}</p>
            <Link href={url}>{i===7?'Calculate ROI':'Explore solution'} <i className="bi bi-arrow-right"/></Link>
          </div>
          {active && <div className="solutionVisual">
            <Photo id={photos[i]} loading="lazy"/>
            <div className="sampleReading">
              <div>{label}<span>Example</span></div>
              <strong>{value}</strong>
              <div>{asset}<b>{status}</b></div>
            </div>
          </div>}
        </div>
      </div>
    })}
  </div>
}


