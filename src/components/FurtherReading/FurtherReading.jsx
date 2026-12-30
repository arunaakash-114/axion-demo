import {Photo} from '../common/Layout/Layout.jsx'
import {Link} from '../common/Navigation/navigation.jsx'
import {cases,features} from '../../data/reading.js'
import TypingHeading from '../../animations/TypingHeading.jsx'
import './reading.css'

function CaseStudy({entry}){
  const [image,alt,title,summary,events,question,answer]=entry
  return <section className="wrap readingBlock caseStudy">
    <div className="row gy-4 align-items-center">
      <div className="col-lg-6 pe-lg-5">
        <small>Worked example</small><h2>{title}</h2><p>{summary}</p>
        <Photo className="featureImage" loading="lazy" id={image} alt={alt}/>
      </div>
      <div className="col-lg-6">
        <ol>{events.map(([step,body],i)=><li key={step}>
          <span aria-hidden="true">0{i+1}</span>
          <div><h3>{step}</h3><p>{body}</p></div>
        </li>)}</ol>
        <div className="caseAnswer"><h3>{question}</h3><p>{answer}</p></div>
      </div>
    </div>
  </section>
}

export default function FurtherReading({page}){
  if(cases[page]) return <CaseStudy entry={cases[page]}/>
  if(!features[page]) return null
  const [image,alt,label,title,first,second,action,url]=features[page]
  return <section className="wrap readingBlock">
    <div className="row gy-4 align-items-center">
      <div className="col-lg-6"><Photo className="featureImage" loading="lazy" id={image} alt={alt}/></div>
      <div className="col-lg-6 ps-lg-5">
        <small>{label}</small>
        {page === 'Home' ? <TypingHeading text={title} /> : <h2>{title}</h2>}
        <p>{first}</p><p>{second}</p>
        <Link className="more" href={url}>{action}<i className="bi bi-arrow-up-right"/></Link>
      </div>
    </div>
  </section>
}
