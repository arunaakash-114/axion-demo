import {useState} from 'react'
import {Page, Photo} from '../Layout'
import {Link} from '../navigation'

const tasks=[
  ['Select a machine','Choose a recurring job and a machine whose operator can review the results with you.'],
  ['Define a good part','Decide how trial cycles, rework and pieces awaiting inspection appear in the shift count.'],
  ['Record a baseline','For one shift, write down the start and end readings, accepted count and minutes lost by cause.'],
  ['Compare the records','Match the machine timeline with the operator log. Ask about gaps before changing a report.'],
  ['Pick one improvement','Name the person responsible and set a review date after another comparable shift.']
]

export default function GettingStarted(){
  const [done,setDone]=useState([])
  return <Page title="Getting Started" intro="Plan a monitoring pilot around one machine, one job and one production question.">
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
