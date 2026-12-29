import { Link } from '../navigation'
import {Page} from '../Layout'
import {useState} from 'react'
import './help.css'

const topicIcons={
  'Getting started':'rocket-takeoff',
  'Understanding reports':'bar-chart-line',
  'Troubleshooting':'tools'
}

const groups=[
  ['Getting started',[
    ['What information should I collect first?', 'List each machine, controller model, shift pattern and job identifier. Start with machine state, accepted part count and timestamps for stops.'],
    ['Can I include older machines?', 'Check the model, available interfaces and documentation with your equipment supplier. If automatic readings are unavailable, manual shift records can still provide a starting point.'],
    ['How do I check the first report?', 'Compare one complete job with the operator log. Check start time, accepted parts and breaks. Resolve differences before combining shifts.']
  ]],
  ['Understanding reports',[
    ['How do I measure downtime?', 'Add up the minutes when a machine was scheduled to produce but could not run. Count overlapping events only once per machine.'],
    ['Why do cycle counts and part counts differ?', 'A fixture may hold more than one part. Trial cycles, rejected parts and rework also affect totals. Check the job setup before changing the count.'],
    ['How should we report a shift crossing midnight?', 'Agree on a shift identifier and a reporting date. Use the full start and end timestamps to include events after midnight.'],
    ['How do I estimate savings?', 'Multiply recoverable hours by the value of each extra productive hour. Include the costs of implementing and running the project.']
  ]],
  ['Troubleshooting',[
    ['Why does the dashboard show an old reading?', 'Check the last update time and compare it with another machine on the same line. Report the affected machine IDs and timestamps to your site support team.'],
    ['What if a stop has no reason?', 'Leave the cause unclassified until the shift lead can review the event with the operator. Keep the duration in the total.'],
    ['What should I include in a support request?', 'Share the machine identifier, time zone, approximate event time and the expected and observed readings. Remove confidential details from screenshots.']
  ]]
]
export default function HelpCenter(){
  const [query,setQuery]=useState('')
  const matches=groups.map(([heading,items])=>[heading,items.filter(pair=>pair.join(' ').toLowerCase().includes(query.trim().toLowerCase()))]).filter(([,items])=>items.length)
  return <Page title="Help Center" intro="Find answers about setup, shift reports and missing readings.">
    <div className="helpLayout">
      <div className="helpTools">
        <label className="helpSearch">Search the help center
          <span><i className="bi bi-search" aria-hidden="true"/>
            <input type="search" placeholder="Try downtime or part count" value={query} onChange={e=>setQuery(e.target.value)}/>
          </span>
        </label>
        <div className="helpLinks">
          <Link href="/getting-started"><i className="bi bi-list-check"/>Start a pilot checklist<i className="bi bi-arrow-right"/></Link>
          <Link href="/solutions/roi-calculator"><i className="bi bi-calculator"/>Estimate ROI<i className="bi bi-arrow-right"/></Link>
        </div>
        <div className="helpContact">
          <h2>Still need help?</h2>
          <Link className="primary" href="/contact-us">Contact Us <i className="bi bi-arrow-up-right"/></Link>
        </div>
      </div>
      <div className="helpAnswers">
        <div role="status">
          {query.trim() && (matches.length
            ? <p>Matching questions: {matches.reduce((total,[,items])=>total+items.length,0)}</p>
            : <div className="helpEmpty"><h2>No answers found</h2><p>Try a shorter term or contact the team.</p>
              <button onClick={()=>setQuery('')}>Clear search</button></div>)}
        </div>
        {matches.map(([heading,items])=><div key={heading} className="helpGroup">
          <h2><i className={'bi bi-'+topicIcons[heading]} aria-hidden="true"/>{heading}</h2>
          {items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>)}
      </div>
    </div>
  </Page>
}
