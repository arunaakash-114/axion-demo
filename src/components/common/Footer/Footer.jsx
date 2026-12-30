import {WaveField} from '../../../animations/Kinetics.jsx'
import {Link, Logo} from '../Navigation/navigation.jsx'
import { solutions } from '../../../data/catalog.js'
import { contact } from '../../../pages/ContactUs/contact'
import './footer.css'

const year = new Date().getFullYear()

export default function Footer(){
  return <footer className="siteFooter">
      <WaveField/>
    <div className="wrap">
      <div className="footerGrid">
        <div className="footerBrand">
          <Logo/>
          <p>Machine monitoring, maintenance planning and production insights for connected factories.</p>
          <Link className="primary" href="/contact-us">Discuss your project <i className="bi bi-arrow-up-right"/></Link>
        </div>
        <div>
          <h2>Solutions</h2>
          {solutions.map(item=><Link href={item.url} key={item.url}>{item.title}</Link>)}
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/about-us">About Us</Link>
          <Link href="/solutions">All Solutions</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href="/getting-started">Getting Started</Link>
          <Link href="/sitemap">Site Map</Link>
          <Link href="/help-center">Help Center</Link>
        </div>
        <div>
          <h2>Get in touch</h2>
          <Link href={'mailto:'+contact.email}><i className="bi bi-envelope"/> {contact.email}</Link>
          {contact.phone && <Link href={'tel:'+contact.phone}>{contact.phone}</Link>}
          <Link href="/contact-us#map"><i className="bi bi-geo-alt"/> {contact.address || 'Map view'}</Link>
          <Link href="/contact-us#enquiry">Contact form ↗</Link>
        </div>
      </div>
      <div className="footerBase">
        <span>© {year} STM MEXA</span>
        <div className="footerPolicies">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        </div>
        <button onClick={()=>window.scrollTo(0,0)}>Back to top <i className="bi bi-arrow-up"/></button>
      </div>
    </div>
  </footer>
}
