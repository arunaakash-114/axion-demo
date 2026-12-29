import {WaveField} from './Kinetics'
import { Link } from './navigation'
import {useState} from 'react'
import {Photo} from './Layout'
import './home.css'

const teams=[
  {
    role:'Shift leaders',image:3862627,alt:'Engineering team reviewing a laptop beside a machine',
    question:'Which orders need attention?',
    text:'Compare the accepted quantity with the shift target. If an order falls behind, check whether parts are awaiting inspection before scheduling another run.',
    link:'smart-operator-dashboard',label:'Operator dashboard'
  },
  {
    role:'Maintenance teams',image:2760243,alt:'Technician inspecting a large industrial assembly',
    question:'Which stop should we investigate first?',
    text:'Group interruptions by cause and add up the lost minutes. Several short stops on the same machine can take more production time than one long breakdown.',
    link:'downtime',label:'Downtime analysis'
  },
  {
    role:'Plant managers',image:4483610,alt:'Warehouse aisles with stacked materials',
    question:'What changed across the plant?',
    text:'Review exceptions from several lines between floor visits. Check who acknowledged each issue and which teams still need help before the next shift starts.',
    link:'mobile-applications',label:'Mobile applications'
  }
]

export function Teams(){
  const [active,setActive]=useState(0)
  const team=teams[active]
  return <section className="wrap teamStory">
    <div className="row align-items-center gy-4">
      <div className="col-lg-6">
        <div className="teamImage">
          <Photo key={team.image} id={team.image} loading="lazy" alt={team.alt}/>
          <WaveField color="#ffffff" effect={["scanner","radar","network"][active]}/>
          <span>0{active+1} / 03</span>
        </div>
      </div>
      <div className="col-lg-6 ps-lg-5">
        <small>By team</small><h2>One shift, three perspectives</h2>
        <div className="teamChoices" role="group" aria-label="Select a team">
          {teams.map(({role},i)=><button key={role} aria-pressed={i===active} onClick={()=>setActive(i)}>{role}</button>)}
        </div>
        <div aria-live="polite">
          <div className="teamDetail" key={team.role}>
            <h3>{team.question}</h3><p>{team.text}</p>
            <Link className="more" href={'/solutions/'+team.link}>{team.label}<i className="bi bi-arrow-right"/></Link>
          </div>
        </div>
      </div>
    </div>
  </section>
}

const scenes=[
  [1267338,'Material flow','A forklift moving materials in a warehouse','When a line waits for stock, compare the request time with the delivery time to find where the delay began.','downtime'],
  [257736,'Energy use','Wiring inside an electrical cabinet','Compare meter readings with job counts to see how much energy each accepted part takes.','energy-monitoring'],
  [257700,'Plant operations','Industrial towers under a blue sky','Review service dates against the production schedule before booking the next inspection.','maintenance-monitoring']
]

export function FieldStories(){
  return <section className="wrap fieldStories">
    <small>Inside the factory</small>
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <h2 className="m-0">Beyond the machine</h2>
      <Link className="more" href="/gallery">View gallery <i className="bi bi-arrow-right"/></Link>
    </div>
    <div className="sceneGrid">
      {scenes.map(([id,title,alt,body,slug])=>
        <Link href={'/solutions/'+slug} key={id}>
          <Photo id={id} alt={alt} loading="lazy"/>
          <i className="bi bi-arrow-up-right"/>
          <div><h3>{title}</h3><p>{body}</p></div>
        </Link>)}
    </div>
  </section>
}

export function ProjectInvite(){
  return <section className="wrap">
    <div className="projectInvite">
      <Photo id={209251} loading="lazy" alt=""/>
      <WaveField color="#ffffff" effect="network"/>
      <div>
        <small>Start a project</small>
        <h2>Which machine would you start with?</h2>
        <p>Tell us what you run, how you track it today and the first question you want your production data to answer.</p>
        <Link className="primary" href="/contact-us">Discuss your project <i className="bi bi-arrow-up-right"/></Link>
      </div>
    </div>
  </section>
}
