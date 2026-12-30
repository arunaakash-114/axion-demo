import { topicIcons, groups, copy } from './content'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import {Page} from '../../components/common/Layout/Layout.jsx'
import {useState} from 'react'
import './help.css'

export default function HelpCenter(){
  const [query,setQuery]=useState('')
  const matches=groups.map(([heading,items])=>[heading,items.filter(pair=>pair.join(' ').toLowerCase().includes(query.trim().toLowerCase()))]).filter(([,items])=>items.length)
  return <Page title={copy.title} intro={copy.intro}>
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
