import {useState} from 'react'
import {groups} from '../routes'
import {Link} from '../navigation'
import {Page} from '../Layout'

export default function SiteMap({missing=false}){
  const [query,setQuery]=useState('')
  const results=Object.entries(groups).map(([name,links])=>[name,links.filter(link=>
    [link.title,link.category,link.description,link.intro].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  )]).filter(([,links])=>links.length)
  return <Page title={missing?'Page not found':'Site Map'} intro={missing?'This link may have moved. Search for a topic or choose a page below.':'Find a solution, explore the guides or jump straight to an article.'}>
    <label>Search the website<input type="search" placeholder="Try energy, downtime or ROI" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <div role="status">{!results.length && <p>No pages match. <button onClick={()=>setQuery('')}>Clear search</button></p>}</div>
    <div className="row gy-4 mt-2">{results.map(([name,links])=>
      <div key={name} className="col-lg-6"><h2 className="fs-3">{name}</h2>
        {links.map(link=><Link className="directoryLink" href={link.url} key={link.url}>{link.title}<i className="bi bi-arrow-up-right"/></Link>)}
      </div>)}</div>
  </Page>
}
