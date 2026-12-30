import { teams, scenes } from './content'
import {WaveField} from '../../animations/Kinetics.jsx'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import {useState} from 'react'
import {Photo} from '../../components/common/Layout/Layout.jsx'
import './home.css'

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
      <div className="col-lg-6 ps-lg-5 teamContent">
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

export function FieldStories(){
  return <section className="wrap fieldStories">
    <small>Inside the factory</small>
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
      <h2 className="m-0">Beyond the machine</h2>
      <Link className="more" href="/gallery">View gallery <i className="bi bi-arrow-right"/></Link>
    </div>
    <div className="sceneGrid">
      {scenes.map(({id,title,alt,body,slug})=>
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
