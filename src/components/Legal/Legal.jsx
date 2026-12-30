import {Words} from '../../animations/Kinetics.jsx'
import { Link } from '../common/Navigation/navigation.jsx'
import {contact} from '../../pages/ContactUs/contact.js'
import './legal.css'

export default function Legal({title,intro,sections,other}){
  return <div className="legal wrap">
    <small>STM MEXA / Website policies</small>
    <h1><Words>{title}</Words></h1>
    <p>{intro}</p>
    <div className="legalBody">
      <div className="legalIndex">
        <small>On this page</small>
        {sections.map(({name},i)=><Link key={name} href={'#item-'+i}>{name}</Link>)}
        <Link href="#questions">Contact</Link>
      </div>
      <div>
        {sections.map(({name,body},i)=><div className="legalItem" key={name} id={'item-'+i}>
          <h2>{name}</h2>{body}
        </div>)}
        <div id="questions" className="panel">
          <h2>Contact</h2>
          <p>For questions about this document, write to STM MEXA at the address below. Include the page name and a brief description of your request.</p>
          <address>{contact.address}</address>
          <Link href={other.url} className="more">{other.title} →</Link>
        </div>
      </div>
    </div>
  </div>
}
