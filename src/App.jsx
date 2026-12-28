import FurtherReading from './FurtherReading'
import { Link } from './navigation'
import { sitePath } from './sitePaths'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import Footer from './Footer'
import { ProjectInvite } from './HomeSections'
import Guide from './Guide'
import { useState, useEffect } from 'react'
import { solutions } from './catalog'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Solutions from './pages/Solutions'
import HelpCenter from './pages/HelpCenter'
import Gallery from './pages/Gallery'
import Blogs, { BlogArticle } from './pages/Blogs'
import {menu,routes} from './routes'
import SiteMap from './pages/SiteMap'
import GettingStarted from './pages/GettingStarted'
import './experience.css'
import ContactUs from './pages/ContactUs'
import MaintenanceMonitoring from './pages/MaintenanceMonitoring'
import ProductionMonitoring from './pages/ProductionMonitoring'
import ProgramTransfer from './pages/ProgramTransfer'
import EnergyMonitoring from './pages/EnergyMonitoring'
import Downtime from './pages/Downtime'
import SmartOperatorDashboard from './pages/SmartOperatorDashboard'
import MobileApplications from './pages/MobileApplications'
import ROICalculator from './pages/ROICalculator'

const pages = {
  '/':Home, '/about-us':AboutUs, '/solutions':Solutions, '/help-center':HelpCenter,
  '/gallery':Gallery, '/blogs':Blogs, '/contact-us':ContactUs,
  '/getting-started':GettingStarted, '/sitemap':SiteMap,
  '/privacy-policy':PrivacyPolicy, '/terms-and-conditions':TermsConditions,
  '/solutions/maintenance-monitoring':MaintenanceMonitoring,
  '/solutions/production-monitoring':ProductionMonitoring,
  '/solutions/program-transfer':ProgramTransfer,
  '/solutions/energy-monitoring':EnergyMonitoring,
  '/solutions/downtime':Downtime,
  '/solutions/smart-operator-dashboard':SmartOperatorDashboard,
  '/solutions/mobile-applications':MobileApplications,
  '/solutions/roi-calculator':ROICalculator
}
const path = sitePath === '/roi-calculator' ? '/solutions/roi-calculator' : sitePath
const route = routes.find(item=>item.url===path)
const CurrentPage = route?.sections ? BlogArticle : pages[path]
document.title = (route?.title ?? 'Page missing') + ' | Axion'

export default function App(){
  const [open,setOpen] = useState(false)
  const [mobile,setMobile] = useState(false)
  useEffect(()=>{
    if(!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting) continue
        entry.target.classList.add("entered")
        observer.unobserve(entry.target)
      }
    },{rootMargin:"0px 0px 40px"})
    document.querySelectorAll("section > .row,.sceneGrid,.projectInvite,section.soft .wrap,.postCard,.storyText img,.legalItem,.featureImage,.videoGallery figure,.contactMap,.contactQuestions,.gallery,.showcase,.content .panel").forEach(element=>{
      element.classList.add("reveal")
      observer.observe(element)
    })
    return ()=>observer.disconnect()
  },[])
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
      <Link href="/" className="logo"><i/>Axion</Link>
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
    <main id="main" tabIndex={-1} className={"page-"+(path.slice(1).split("/").pop() || "home")}>{CurrentPage?<CurrentPage post={route}/>:<SiteMap missing/>}<FurtherReading page={route?.title}/><Guide page={route?.title}/>{CurrentPage===Home && <ProjectInvite/>}</main>
    <Footer/>
  </>
}


