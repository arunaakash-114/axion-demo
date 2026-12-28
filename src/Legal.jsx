import {contact} from './contact'
import './legal.css'

export default function Legal({title,intro,sections,other}){
  return <div className="legal wrap">
    <small>Axion / Website policies</small>
    <h1>{title}</h1>
    <p>{intro}</p>
    <div className="legalBody">
      <div className="legalIndex">
        <small>On this page</small>
        {sections.map(({name},i)=><a key={name} href={'#item-'+i}>{name}</a>)}
        <a href="#questions">Contact</a>
      </div>
      <div>
        {sections.map(({name,body},i)=><div className="legalItem" key={name} id={'item-'+i}>
          <h2>{name}</h2>{body}
        </div>)}
        <div id="questions" className="panel">
          <h2>Contact</h2>
          <p>For questions about this document, write to Axion at the address below. Include the page name and a brief description of your request.</p>
          <address>{contact.address}</address>
          <a href={other.url} className="more">{other.title} →</a>
        </div>
      </div>
    </div>
  </div>
}

