import {Words} from '../Kinetics'
import {useState} from 'react'
import {Link} from '../navigation'
import {Photo} from '../Layout'
import {contact} from '../contact'

const topics = [
  ['Machine monitoring enquiry','Monitoring','activity','How many machines do you run, and what would you like to track?'],
  ['Product demonstration','Product demo','play-circle','Which workflow should we demonstrate? Include your team size and preferred time zone.'],
  ['Technical support','Support','headset','Describe the issue, machine ID, when it happened and what you expected to see.'],
  ['Meeting request','Meeting','calendar3','Suggest a date, time zone and agenda. Would you prefer an online or in-person meeting?']
]

function CopyButton({label,text}){
  const [status,setStatus]=useState('')
  async function copy(){
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied')
    } catch {
      setStatus('Select the text below to copy it manually.')
    }
  }
  return <div className="copyTools">
    <button type="button" onClick={copy}><i className="bi bi-copy"/> {label}</button>
    <span role="status">{status}</span>
    {status && status!=='Copied' && <textarea readOnly aria-label={label} value={text} onFocus={e=>e.target.select()}/>}
  </div>
}

function Enquiry(){
  const [topic,setTopic]=useState(0)
  const [message,setMessage]=useState('')
  const [draft,setDraft]=useState('')
  const [subject,,,hint]=topics[topic]
  function openEmail(event){
    event.preventDefault()
    const fields=new FormData(event.currentTarget)
    const body=Array.from(fields,([key,value])=>key+': '+value.trim()).join('\n\n')
    setDraft(body)
    location.href='mailto:'+contact.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  }
  return <form id="enquiry" onSubmit={openEmail} onChange={()=>setDraft('')}>
    <h2>How can we help?</h2>
    <fieldset>
      <legend>Choose a topic</legend>
      <div className="topicOptions">
        {topics.map(([value,label,icon],i)=><label key={value}>
          <input type="radio" name="Topic" value={value} checked={topic===i} onChange={()=>setTopic(i)}/>
          <span><i className={'bi bi-'+icon}/>{label}</span>
        </label>)}
      </div>
    </fieldset>
    <div className="row gx-3">
      <label className="col-sm-6">Name<input required autoComplete="name" name="Name" placeholder="Full name" pattern=".*\S.*"/></label>
      <label className="col-sm-6">Work email<input required autoComplete="email" name="Work email" type="email" placeholder="you@company.com"/></label>
    </div>
    <label>Company<input required autoComplete="organization" name="Company" placeholder="Company name" pattern=".*\S.*"/></label>
    <label>Message <span className="messageCount">{message.length} / 1000</span>
      <textarea className="form-control" name="Message" rows="4" maxLength="1000" required value={message}
        onChange={e=>{setMessage(e.target.value);e.target.setCustomValidity(e.target.value.trim()?'':'Please enter your message.')}}
        placeholder={hint} aria-describedby={message?"topicHint":undefined}/>
    </label>
    {message && <p className="fieldHint" id="topicHint" key={topic} aria-live="polite">{hint}</p>}
    <button className="primary w-100 justify-content-center">Open email draft <i className="bi bi-arrow-up-right"/></button>
    <p className="draftHint"><i className="bi bi-envelope"/> Review and send the draft in your email app.</p>
    {draft && <div className="draftBackup">No email app? Copy the enquiry into your webmail and send it to {contact.email}.
      <CopyButton label="Copy enquiry" text={draft}/>
    </div>}
  </form>
}

function MapView(){
  const {address,mapURL}=contact
  const external='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(address)
  return <div id="map" className="contactMap">
    <div className="mapText">
      <small>Coimbatore</small>
      <h2>Plan your visit</h2>
      <address>{address}</address>
      <CopyButton label="Copy address" text={address}/>
      <p>Include your preferred date, arrival time and number of visitors in your meeting request. Please confirm the appointment before travelling.</p>
      <Link className="primary" href={external} target="_blank" rel="noreferrer">
        Get directions <i className="bi bi-arrow-up-right"/>
      </Link>
    </div>
    <iframe loading="lazy" src={mapURL} title="Gandhipuram, Coimbatore" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
  </div>
}

const resources=[
  [2760241,'Planning a pilot','Choose one machine and build a checklist for your first shift.','Getting Started','/getting-started'],
  [3862132,'Checking a report','Investigate stale readings, part counts and missing stop reasons.','Help Center','/help-center'],
  [2569839,'Estimating savings','Compare the value of recovered hours with first-year costs.','ROI Calculator','/solutions/roi-calculator']
]

export default function ContactUs(){
  return <>
    <div className="contactHero">
      <div className="contactLead">
        <Photo id={3862135} alt="" fetchPriority="high"/>
        <div>
          <small>Contact Us</small>
          <h1><Words>Let’s talk about</Words> <em><Words offset={3}>your shop floor.</Words></em></h1>
          <p>From a single CNC machine to a second production site, tell us what you want to measure and where you need help.</p>
        </div>
        <div className="contactLinks">
          <Link href={'mailto:'+contact.email}><i className="bi bi-envelope"/>{contact.email}</Link>
          {contact.phone && <Link href={'tel:'+contact.phone}><i className="bi bi-telephone"/>{contact.phone}</Link>}
          <Link href="#map"><i className="bi bi-geo-alt"/>Gandhipuram, Coimbatore <i className="bi bi-arrow-down"/></Link>
        </div>
      </div>
      <Enquiry/>
    </div>
    <section className="wrap contactResources">
      <small>Quick links</small><h2>Tools for your next step</h2>
      <div className="row g-4">{resources.map(([id,title,body,label,url])=>
        <div key={id} className="col-md-4"><Link href={url}>
          <div><Photo id={id} loading="lazy" alt=""/></div>
          <h3>{title}</h3><p>{body}</p><span className="primary">{label} <i className="bi bi-arrow-up-right"/></span>
        </Link></div>)}</div>
      <MapView/>
      <div className="contactQuestions">
        <div><small>Common questions</small><h2>Before you get in touch</h2>
          <Link className="more" href="/help-center">Browse all answers →</Link>
        </div>
        <div>
          <details><summary>Can I request a product demonstration?</summary><p>Choose Product demo above. Tell us which part of your workflow to cover, who will attend and a suitable time with your time zone.</p></details>
          <details><summary>What if I have several machine types?</summary><p>Start with one representative machine from each group. Include its controller model if known, how many machines share it and which signals you already record.</p></details>
          <details><summary>How do I explain a reporting issue?</summary><p>Give one example with a machine ID, shift, timestamp and expected and observed readings. Mention whether other machines show the same issue.</p></details>
          <details><summary>Can I attach a photo or a shift report?</summary><p>Attach it in your email app after opening the draft. Remove passwords, proprietary programs and sensitive production details first. Read our <Link href="/privacy-policy">Privacy Policy</Link> for more information.</p></details>
          <details><summary>Does a meeting request confirm my visit?</summary><p>No. Send the draft and wait for confirmation of the date, time and meeting location before travelling.</p></details>
        </div>
      </div>
    </section>
  </>
}
