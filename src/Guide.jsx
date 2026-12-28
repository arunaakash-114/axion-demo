import { Link } from './navigation'
import { guides } from './guides'
import { solutions } from './catalog'

export default function Guide({page}){
  const guide = guides[page]
  if (!guide) return null
  const {title,steps,example,faq,next}=guide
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
        <div className="col-lg-6"><div className="panel bg-white"><small>{page==='Contact Us'?'Sample enquiry':'Shop floor example'}</small><p>{example}</p></div></div>
        <div className="col-lg-6 ps-lg-5">
          <h3>{faq[0]}</h3><p>{faq[1]}</p>
          <Link className="more" href={related.url}>{related.title} <i className="bi bi-arrow-right"/></Link>
        </div>
      </div>
    </div>
  </section>
}

