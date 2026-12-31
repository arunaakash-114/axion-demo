import { copy } from './content'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import { Page, Photo } from '../../components/common/Layout/Layout.jsx'
export default function AboutUs(){
  return <Page title={copy.title} intro={copy.intro}>
    <div className="row align-items-center gy-4 aboutIntro"><div className="col-lg-6 pe-lg-5"><small>{copy.label}</small><h2>{copy.heading}</h2>{copy.overview.slice(0,2).map(line=><p key={line}>{line}</p>)}</div>
    <div className="col-lg-6"><Photo id={3846508} alt="Workshop technician at a machine" className="featureImage"/></div></div>
  <div className="mt-5 mx-auto" style={{maxWidth:820}}>
      {copy.overview.slice(2).map(line=><p key={line}>{line}</p>)}
      <blockquote className="fs-4 border-start border-danger border-3 ps-4 my-4">{copy.closing}</blockquote>
      <Link className="primary" href="/solutions">Explore solutions →</Link>
    </div>
  </Page>
}
