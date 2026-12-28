import { solutions } from './catalog'
import { contact } from './contact'
import './contact.css'

const year = new Date().getFullYear()

export default function Footer(){
  return <footer className="siteFooter">
    <div className="wrap">
      <div className="footerGrid">
        <div className="footerBrand">
          <a href="/" className="logo"><i/>Axion</a>
          <p>Machine monitoring, maintenance planning and production insights for connected factories.</p>
          <a className="primary" href="/contact-us">Discuss your project <i className="bi bi-arrow-up-right"/></a>
        </div>
        <div>
          <h2>Solutions</h2>
          {solutions.map(item=><a href={item.url} key={item.url}>{item.title}</a>)}
        </div>
        <div>
          <h2>Explore</h2>
          <a href="/about-us">About Us</a>
          <a href="/solutions">All Solutions</a>
          <a href="/gallery">Gallery</a>
          <a href="/blogs">Blogs</a>
          <a href="/help-center">Help Center</a>
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={'mailto:'+contact.email}><i className="bi bi-envelope"/> {contact.email}</a>
          {contact.phone && <a href={'tel:'+contact.phone}>{contact.phone}</a>}
          <a href="/contact-us#map"><i className="bi bi-geo-alt"/> {contact.address || 'Map view'}</a>
          <a href="/contact-us#enquiry">Contact form ↗</a>
        </div>
      </div>
      <div className="footerBase">
        <span>© {year} Axion</span>
        <div className="footerPolicies">
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms &amp; Conditions</a>
        </div>
        <button onClick={()=>window.scrollTo(0,0)}>Back to top <i className="bi bi-arrow-up"/></button>
      </div>
    </div>
  </footer>
}


