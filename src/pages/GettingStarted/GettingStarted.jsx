import { tasks, copy } from './content'
import {useState} from 'react'
import {Page, Photo} from '../../components/common/Layout/Layout.jsx'
import {Link} from '../../components/common/Navigation/navigation.jsx'

export default function GettingStarted(){
  const [done,setDone]=useState([])
  return <Page title={copy.title} intro={copy.intro}>
    <div className="row gy-4">
      <div className="col-lg-6 pe-lg-5">
        <small>Pilot checklist</small><h2>Prepare your first shift</h2>
        <p>Check off the steps as you go. Your selections reset when you leave the page.</p>
        <div className="pilotMeter"><div style={{width:done.length/tasks.length*100+'%'}}/></div>
        <p aria-live="polite">{done.length} of {tasks.length} complete</p>
        {tasks.map(([title,body])=><label className="pilotTask" key={title}>
          <input type="checkbox" checked={done.includes(title)} onChange={e=>setDone(e.target.checked?[...done,title]:done.filter(t=>t!==title))}/>
          <span>{title}<span>{body}</span></span>
        </label>)}
        <button className="more" onClick={()=>setDone([])}>Reset checklist</button>
      </div>
      <div className="col-lg-6"><Photo id={3862632} className="featureImage" alt="Engineer working at a production station"/>
        <div className="panel mt-4"><small>Example pilot</small><h3>Why did output drop after lunch?</h3>
          <p>Record the last completed part before the break and the first one after it. Separate scheduled break time from delays waiting for tooling or inspection.</p>
          <p>Compare the same job on the next shift. Did the delay return at the same point? Ask the operator which step took longer.</p>
          <Link href="/blogs/downtime-review" className="more">Review downtime →</Link>
        </div>
      </div>
    </div>
  </Page>
}
