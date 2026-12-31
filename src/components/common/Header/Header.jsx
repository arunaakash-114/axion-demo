import { useEffect, useRef, useState } from 'react'
import { Link, Logo } from '../Navigation/navigation.jsx'
import { siteHref } from '../../../routes/sitePaths.js'
import { solutions } from '../../../data/catalog.js'
import { flow } from '../../../pages/Solutions/content.js'
import './header.css'

const products = Object.fromEntries(solutions.map(item => {
  const slug = item.url.split('/').pop()
  return [slug, {...item, icon: flow.icons[slug]}]
}))

const panels = {
  Solutions: [
    ['Machine monitoring', ['production-monitoring','maintenance-monitoring','downtime','energy-monitoring'].map(key=>products[key])],
    ['Smart manufacturing', ['smart-operator-dashboard','program-transfer','mobile-applications','roi-calculator'].map(key=>products[key])]
  ],
  Resources: [
    ['Learn', [
      {title:'Getting Started', url:'/getting-started', icon:'signpost-split', description:'Plan your first connected machine.'},
      {title:'Blogs', url:'/blogs', icon:'journal-text', description:'Read practical shopfloor guides.'},
      {title:'Gallery', url:'/gallery', icon:'images', description:'Explore manufacturing photos.'}
    ]],
    ['Tools & support', [
      products['roi-calculator'],
      {title:'Help Center', url:'/help-center', icon:'question-circle', description:'Find answers and troubleshooting tips.'}
    ]]
  ]
}

function Panel({name,path}) {
  const isSolutions = name==='Solutions'
  return <div className="megaPanel" id={'panel-'+name}>
    <div className="wrap megaGrid">
      {panels[name].map(([heading,items])=>
        <section key={heading}>
          <h2>{heading}</h2>
          {items.map(({title,url,icon,description})=>
            <Link key={url} href={url} aria-current={path===url?'page':undefined}>
              <i className={'bi bi-'+icon} aria-hidden="true"/>
              <span>{title}<span>{description}</span></span>
            </Link>)}
        </section>
      )}
      <Link className="megaFeature" href={isSolutions?'/contact-us#demo':'/getting-started'}>
        <img src={siteHref('/photos/'+(isSolutions?2760243:3862627)+'.jpg')} alt=""/>
        <strong>{isSolutions?'See MEXA in action':'Connect your first machine'}</strong>
        <span>{isSolutions?'Request a Demo':'Plan your pilot'} <i className="bi bi-arrow-up-right"/></span>
      </Link>
      {isSolutions && <div className="megaFooter">
        <Link className="megaAll" href="/solutions">All solutions <i className="bi bi-arrow-right" aria-hidden="true"/></Link>
      </div>}
    </div>
  </div>
}

export default function Header({path}) {
  const [open,setOpen] = useState(null)
  const [mobile,setMobile] = useState(false)
  const timer = useRef()
  const header = useRef(null)
  function close(){
    clearTimeout(timer.current)
    setOpen(null)
    setMobile(false)
  }
  useEffect(()=>{
    function outside(e){
      if(!header.current.contains(e.target) || (e.type==='click' && !e.target.closest('button'))) close()
    }
    function escape(e){
      if(e.key!=='Escape') return
      clearTimeout(timer.current)
      if(open){
        header.current.querySelector('[aria-controls="panel-'+open+'"]').focus()
        setOpen(null)
      } else if(mobile){
        header.current.querySelector('.toggle').focus()
        setMobile(false)
      }
    }
    const breakpoint=matchMedia('(max-width:1050px)')
    breakpoint.addEventListener('change',close)
    document.addEventListener('click',outside)
    document.addEventListener('focusin',outside)
    document.addEventListener('keydown',escape)
    return ()=>{
      breakpoint.removeEventListener('change',close)
      document.removeEventListener('click',outside)
      document.removeEventListener('focusin',outside)
      document.removeEventListener('keydown',escape)
    }
  },[open,mobile])
  useEffect(()=>()=>clearTimeout(timer.current),[])
  function direct(title,url){
    return <div className={path===url?'active':''}>
      <Link href={url} aria-current={path===url?'page':undefined}>{title}</Link>
    </div>
  }
  return <>
    <a className="skipPage" href="#main">Skip to content</a>
    <header ref={header}><div className="bar">
      <Logo/>
      <button className="toggle" aria-expanded={mobile} aria-controls="mainNav"
        onClick={()=>mobile?close():setMobile(true)}>{mobile?'Close ×':'Menu ☰'}</button>
      <nav id="mainNav" aria-label="Main" className={mobile?'visible':''}>
        {direct('Home','/')}
        {direct('About Us','/about-us')}
        {Object.keys(panels).map(name=>{
          const expanded=open===name
          const active=name==='Solutions'?path.startsWith('/solutions'):
            ['/getting-started','/gallery','/help-center','/blogs'].some(url=>path===url || path.startsWith(url+'/'))
          return <div key={name} className={'megaGroup'+(active?' active':'')}
            onPointerEnter={e=>{
              if(e.pointerType!=='mouse' || mobile || expanded) return
              clearTimeout(timer.current)
              timer.current=setTimeout(()=>setOpen(name),160)
            }}
            onPointerLeave={e=>{
              if(e.pointerType!=='mouse' || mobile) return
              clearTimeout(timer.current)
              if(!e.currentTarget.querySelector('.megaPanel :focus')) setOpen(null)
            }}
            onBlur={e=>{
              if(!e.currentTarget.contains(e.relatedTarget)) setOpen(null)
            }}>
            <button aria-expanded={expanded} aria-controls={'panel-'+name}
              onClick={()=>{clearTimeout(timer.current);setOpen(expanded?null:name)}}>
              {name}<i className="bi bi-chevron-down" aria-hidden="true"/>
            </button>
            {expanded && <Panel name={name} path={path}/>}
          </div>
        })}
        {direct('Contact Us','/contact-us')}
        {direct(<>Request a Demo <i className="bi bi-arrow-up-right ms-2"/></>,'/contact-us#demo')}
      </nav>
    </div></header>
  </>
}
