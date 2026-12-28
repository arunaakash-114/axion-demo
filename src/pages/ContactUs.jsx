import { Link } from '../navigation'
import {Page} from '../Layout'
import {contact} from '../contact'

function MapView(){
  const {address,mapURL}=contact
  const external='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(address)
  return <div id="map" className="contactMap">
    <div className="mapText">
      <small>Coimbatore</small>
      <h2>Plan your visit</h2>
      <address>{address}</address>
      <p>Please confirm your appointment and arrival time by email before travelling.</p>
      <Link className="primary" href={external} target="_blank" rel="noreferrer">
        Get directions <i className="bi bi-arrow-up-right"/>
      </Link>
    </div>
    <iframe loading="lazy" src={mapURL} title="Gandhipuram, Coimbatore" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
  </div>
}
export default function ContactUs(){
  function draft(event){
    event.preventDefault()
    const fields=new FormData(event.currentTarget)
    const body=Array.from(fields,([key,value])=>key+': '+value).join('\n\n')
    location.href='mailto:'+contact.email+'?subject='+encodeURIComponent(fields.get('Topic'))+'&body='+encodeURIComponent(body)
  }
  return <Page title="Contact Us" intro="Tell us about your machines and the challenges on your shop floor.">
    <div className="row gy-4">
      <div className="col-lg-5 pe-lg-5">
        <small>Get in touch</small><h2>Discuss your project</h2>
        <p>Planning a pilot or expanding to a second site? Share your machine count, controller models and the first problem you want to solve.</p>
        <div className="contactLinks">
          <Link href={'mailto:'+contact.email}><i className="bi bi-envelope"/>{contact.email}</Link>
          {contact.phone && <Link href={'tel:'+contact.phone}><i className="bi bi-telephone"/>{contact.phone}</Link>}
          <Link href="#map"><i className="bi bi-geo-alt"/>View map</Link>
          <Link href="/help-center"><i className="bi bi-question-circle"/>Visit the Help Center</Link>
        </div>
      </div>
      <div className="col-lg-7">
        <form id="enquiry" onSubmit={draft} className="panel">
          <h3 className="mb-4">Project enquiry</h3>
          <div className="row">{['Name','Work email','Company'].map(name=>
            <label className={name==='Company'?'col-12':'col-sm-6'} key={name}>{name}
              <input required name={name} type={name==='Work email'?'email':'text'}/>
            </label>)}</div>
          <label>What can we help with?
            <select className="form-select mt-2" name="Topic">
              <option>Machine monitoring enquiry</option><option>Product demonstration</option>
              <option>Technical support</option><option>Meeting request</option>
            </select>
          </label>
          <label>Message<textarea className="form-control mt-2" rows="4" name="Message" maxLength="1000" required/></label>
          <button className="primary w-100 justify-content-center">Open email draft <i className="bi bi-arrow-up-right"/></button>
          <p className="mt-3 mb-0">Review and send the message in your email app.</p>
        </form>
      </div>
    </div>
    <MapView/>
    <div className="contactQuestions">
      <small>Common questions</small><h2>Before you get in touch</h2>
      <details><summary>Can I request a product demonstration?</summary><p>Choose Product demonstration in the form. Include the workflow you want to see, who will attend and a suitable time with your time zone.</p></details>
      <details><summary>What details help with a reporting issue?</summary><p>Include the machine ID, shift, time of the event and the readings you expected and observed. Remove any confidential information before attaching a screenshot in your email app.</p></details>
      <details><summary>Can I estimate savings before a meeting?</summary><p>Use your estimated recoverable hours, hourly value and first-year costs in the <Link href="/solutions/roi-calculator">ROI calculator</Link>.</p></details>
    </div>
  </Page>
}


