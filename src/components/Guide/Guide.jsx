import { Link } from '../common/Navigation/navigation.jsx'
import {Photo} from '../common/Layout/Layout.jsx'
import { guides } from '../../data/guides.js'
import { solutions } from '../../data/catalog.js'

const fieldNotes = {
  'Maintenance Monitoring':[2760241,'Heavy equipment inspection','Read the meter before planning a service','service-dates'],
  'Production Monitoring':[3862632,'A production workstation','Check how many parts each cycle produces','cycle-counts'],
  'Program Transfer':[3862135,'A team reviewing drawings','Keep the program revision in the handover','shift-handover'],
  'Energy Monitoring':[2569839,'Pipework and shared plant equipment','Check which machines share a meter','energy-per-part'],
  'Downtime':[1267338,'A forklift carrying supplies','Separate delivery delays from restart time','material-delays'],
  'Smart Operator Dashboard':[3862132,'An operator monitoring multiple displays','Record who owns each open action','shift-handover'],
  'Mobile Applications':[4483614,'Two workers taking a break outside','Review recurring stops across shifts','downtime-review'],
  Home:[3862132,'An operator at a control desk','Plan the next handover','shift-handover'],
  Solutions:[2569839,'Factory infrastructure','Measure energy per accepted part','energy-per-part'],
  'About Us':[3862135,'A technician and colleague reviewing a plan','Connect shift notes to maintenance priorities','downtime-review'],
  'Contact Us':[3862627,'Engineers discussing production data','Prepare a shift report for your enquiry','shift-handover']
}

export default function Guide({page}){
  const guide = guides[page]
  if (!guide) return null
  const {title,steps,example,faq,next}=guide
  const [photo,alt,caption,slug]=fieldNotes[page]
  const related=solutions.find(item=>item.url==='/solutions/'+next)
  return <section className="soft">
    <div className="wrap">
      <small>{page==='Contact Us'?'Project checklist':'Practical guide'}</small>
      <h2 className="mb-5">{title}</h2>
      <div className="row gy-4">
        {steps.map(([heading,body],i)=><div key={heading} className="col-lg-4">
          <div className="border-top pt-3 pe-lg-3">
            <strong className="d-block mb-3" >0{i+1}</strong>
            <h3>{heading}</h3><p className="mb-0 fs-6">{body}</p>
          </div>
        </div>)}
      </div>
      <div className="row gy-4 mt-3 align-items-center">
        <div className="col-lg-6"><div className="panel bg-white guidePhoto"><Photo id={photo} alt={alt} loading="lazy" className="featureImage"/><small>{page==='Contact Us'?'Sample enquiry':'Shop floor example'}</small><p>{example}</p><Link href={"/blogs/"+slug}>{caption} ↗</Link></div></div>
        <div className="col-lg-6 ps-lg-5">
          <h3>{faq[0]}</h3><p>{faq[1]}</p>
          <Link className="more" href={related.url}>{related.title} <i className="bi bi-arrow-right"/></Link>
        </div>
      </div>
    </div>
  </section>
}

