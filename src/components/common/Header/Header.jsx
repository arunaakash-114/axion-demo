import { useEffect, useState } from 'react'
import { Link, Logo } from '../Navigation/navigation.jsx'
import { menu } from '../../../routes/routes.js'
import { solutions } from '../../../data/catalog.js'
import './header.css'

export default function Header({ path }) {
  const [open,setOpen] = useState(false)
  const [mobile,setMobile] = useState(false)
  useEffect(()=>{
    function close(e){
      if(e.key==='Escape' || (e.type==='click' && !e.target.closest('header'))){
        setOpen(false)
        setMobile(false)
      }
    }
    document.addEventListener('click',close)
    document.addEventListener('keydown',close)
    return ()=>{
      document.removeEventListener('click',close)
      document.removeEventListener('keydown',close)
    }
  },[])
  return <>
    <a className="skipPage" href="#main">Skip to content</a>
    <header><div className="bar">
      <Logo/>
      <button className="toggle" aria-expanded={mobile} onClick={()=>setMobile(!mobile)}>{mobile?"Close ×":"Menu ☰"}</button>
      <nav className={mobile?'visible':''}>
        {menu.map(({title,url})=><div key={url} className={path===url || path.startsWith(url+'/')?'active':''}>
          <Link href={url} aria-current={path===url?"page":undefined}>{title}{url==="/contact-us" && <i className="bi bi-arrow-up-right ms-2"/>}</Link>
          {url==='/solutions' && <>
            <button aria-label="Toggle solutions" aria-expanded={open} onClick={()=>setOpen(!open)}><i className="bi bi-chevron-down"/></button>
            {open && <aside>{solutions.map(s=><Link key={s.url} href={s.url}>{s.title}</Link>)}</aside>}
          </>}
        </div>)}
      </nav>
    </div></header>
  </>
}
