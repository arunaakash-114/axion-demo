import { descriptions, copy } from './content'
import {Words} from '../../animations/Kinetics.jsx'
import {useState} from 'react'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import { Page, Photo } from '../../components/common/Layout/Layout.jsx'
import { posts } from './posts'
import './blogs.css'

const readingMinutes=sections=>Math.ceil(sections.flat().join(" ").split(/\s+/).length/200)

const addedFormat=new Intl.DateTimeFormat('en-IN',{
  day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',
  hour12:true,timeZone:'Asia/Kolkata'
})

function AddedTime({post}){
  return <time className="blogAdded" dateTime={post.addedAt}>
    <i className="bi bi-calendar3" aria-hidden="true"/>
    Added {addedFormat.format(new Date(post.addedAt))} IST
  </time>
}

function PostCards({items,listing=false}){
  return <div className="row gy-5">{items.map(post=>
    <article key={post.url} className="col-md-6">
      <Link className="postCard" href={post.url}>
        <div className="ratio ratio-16x9 mb-4">
          <Photo id={post.photos[0]} loading="lazy" className="object-fit-cover"/>
          {listing && <span className="blogDuration"><i className="bi bi-clock" aria-hidden="true"/> {readingMinutes(post.sections)} min read</span>}
        </div>
        <small>{post.category}</small>
        <h2 className="fs-2">{post.title}</h2>
        <AddedTime post={post}/>
        <p>{post.intro}</p>
        <span className="readArticle">Read article <i aria-hidden="true" className="bi bi-arrow-up-right"/></span>
      </Link>
    </article>)}</div>
}

export default function Blogs(){
  const [query,setQuery]=useState('')
  const [topic,setTopic]=useState('')
  const term=query.trim().toLowerCase()
  const filtered=posts.filter(post=>(!topic || post.category===topic) &&
    [post.title,post.intro,post.category,...post.sections.flat()].join(' ').toLowerCase().includes(term))
  return <Page title={copy.title} intro={copy.intro}>
    <div className="blogLibrary">
      <div className="blogToolbar">
        <h2>Articles <span aria-live="polite" aria-atomic="true">{filtered.length}<span className="visually-hidden"> articles found</span></span></h2>
        <label><i className="bi bi-search" aria-hidden="true"/>
          <input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={e=>setQuery(e.target.value)}/>
        </label>
        <select className="form-select" aria-label="Filter by topic" value={topic} onChange={e=>setTopic(e.target.value)}>
          <option value="">All topics</option>
          {[...new Set(posts.map(post=>post.category))].map(name=><option key={name}>{name}</option>)}
        </select>
      </div>
      {filtered.length ? <PostCards items={filtered} listing/> :
        <div className="blogEmpty" role="status"><h3>No articles found</h3>
          <p>Try another topic or a shorter search.</p>
          <button onClick={()=>{setQuery('');setTopic('')}}>Clear filters</button>
        </div>}
    </div>
    <Link className="more blogHelpLink mt-5" href="/help-center">Explore the Help Center →</Link>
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
        <small>{category} · {readingMinutes(sections)} min read</small>
        <h1><Words>{title}</Words></h1>
        <AddedTime post={post}/>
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
