import { copy } from './content'
import { Link } from '../../components/common/Navigation/navigation.jsx'
import { Page, Photo } from '../../components/common/Layout/Layout.jsx'
export default function AboutUs(){
  return <Page title={copy.title} intro={copy.intro}>
    <div className="row align-items-center gy-4 aboutIntro"><div className="col-lg-6 pe-lg-5"><small>{copy.label}</small><h2>{copy.heading}</h2><p>{copy.goal}</p>
    <Link href="/solutions">{copy.solutionsLink}</Link>
  <p className="mt-4">{copy.example}</p>
    <Link href="/getting-started" className="primary">{copy.pilotLink}</Link></div>
    <div className="col-lg-6"><Photo id={3846508} alt="Workshop technician at a machine" className="featureImage"/></div></div>
  </Page>
}
