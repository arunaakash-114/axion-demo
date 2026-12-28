import {Words} from '../Kinetics'
import {useState} from 'react'
import { Link } from '../navigation'
import { Page, Photo } from '../Layout'
import { posts } from '../posts'
import '../blogs.css'

const descriptions={
  4483613:'Two workers discussing a task outside the building',
  3862628:'Colleagues reviewing a printed chart',
  3862638:'Technician inspecting equipment at a workstation',
  3862636:'Hands comparing charts and written notes',
  4483775:'Warehouse team member walking between stocked racks',
  4483609:'Storage aisle with marked warehouse bays',
  3862149:'Team reviewing readings on monitors',
  3862153:'Laptop, notebook and printed documents on a desk',
  3862618:'Engineers discussing a machine on the production floor',
  3862627:'Engineering team reviewing a laptop beside factory equipment',
  1108101:'Operator working at a machine station',
  256297:'Large assemblies on the production floor',
  3846554:'Laptop and tools on a workshop bench',
  2760243:'Technician inspecting an industrial assembly',
  4483610:'Materials stored on warehouse racks',
  1267338:'Forklift moving stock through a warehouse',
  209251:'Industrial loading area',
  236722:'Industrial plant illuminated at night',
  257736:'Electrical distribution equipment',
  257700:'Towers and pipework at an industrial plant'
}

function PostCards({items}){
  return <div className="row gy-5">{items.map(post=>
    <article key={post.url} className="col-md-6">
      <Link className="postCard" href={post.url}>
        <div className="ratio ratio-16x9 mb-4">
          <Photo id={post.photos[0]} loading="lazy" className="object-fit-cover"/>
        </div>
        <small>{post.category}</small>
        <h2 className="fs-2">{post.title}</h2>
        <p>{post.intro}</p>
        <span className="readArticle">Read article <i aria-hidden="true" className="bi bi-arrow-up-right"/></span>
      </Link>
    </article>)}</div>
}

export default function Blogs(){
  const [query,setQuery]=useState('')
  const filtered=posts.filter(post=>[post.title,post.intro,post.category,...post.sections.flat()].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <Page title="Blogs" intro="Practical guides, worked examples and checklists for manufacturing teams.">
    <label className="mb-4">Search articles<input type="search" placeholder="Try maintenance or inspection" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    {!filtered.length && <p role="status">No articles found. <button onClick={()=>setQuery("")}>Clear search</button></p>}
    <PostCards items={filtered}/>
    <Link className="more mt-5" href="/help-center">Explore the Help Center →</Link>
  </Page>
}

export function BlogArticle({post}){
  const {title,category,photos,intro,sections,checklist}=post
  const [checked,setChecked]=useState([])
  const related=post.related.map(index=>posts[index])
  return <>
    <article className="story wrap">
      <div className="storyTitle">
        <Link href="/blogs"><i className="bi bi-arrow-left"/> All blogs</Link>
        <small>{category} · {Math.ceil(sections.flat().join(" ").split(/\s+/).length/200)} min read</small>
        <h1><Words>{title}</Words></h1>
        <p>{intro}</p>
      </div>
      <Photo className="storyCover" id={photos[0]} alt={descriptions[photos[0]]} fetchPriority="high"/>
      <div className="storyLayout">
        <div className="contents">
          <small>In this article</small>
          {sections.map(([heading],i)=><Link key={heading} href={'#part-'+i}>{heading}</Link>)}
          <Link href="#checklist">Shift checklist</Link>
        </div>
        <div className="storyText">
          {sections.map(([heading,first,second],i)=><div key={heading}>
            <h2 id={'part-'+i}>{heading}</h2>
            <p>{first}</p><p>{second}</p>
            {i<photos.length-1 && <Photo loading="lazy" id={photos[i+1]} alt={descriptions[photos[i+1]]}/>}
          </div>)}
          <div id="checklist" className="panel">
            <h2>Shift checklist</h2>
            <p aria-live="polite">{checked.length} of {checklist.length} complete for this visit</p>
            {checklist.map(item=><label className="pilotTask" key={item}>
              <input type="checkbox" checked={checked.includes(item)} onChange={e=>setChecked(e.target.checked?[...checked,item]:checked.filter(value=>value!==item))}/>
              {item}
            </label>)}
          </div>
          <Link className="more mt-4" href="/blogs">← Back to all blogs</Link>
        </div>
      </div>
    </article>
    <section className="wrap related">
      <small>Keep reading</small><h2>Related articles</h2>
      <PostCards items={related}/>
    </section>
  </>
}

