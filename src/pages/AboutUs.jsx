import { Link } from '../navigation'
import { Page, Photo } from '../Layout'
export default function AboutUs(){
  return <Page title="About Us" intro="STM MEXA brings production, maintenance and energy data together for manufacturing teams.">
    <div className="row align-items-center gy-4 aboutIntro"><div className="col-lg-6 pe-lg-5"><small>Our approach</small><h2>Start with a question from the floor</h2><p>Our goal is to help operators and managers answer three questions during every shift. Which machines are running? Where is time being lost? What needs attention next?</p>
    <Link href="/solutions">Explore our solutions →</Link>
  <p className="mt-4">A machine counter tells you how often a cycle finished. An operator can tell you which cycles were trials. We bring those observations together so the shift report reflects what actually shipped.</p>
    <Link href="/getting-started" className="primary">Plan a pilot →</Link></div>
    <div className="col-lg-6"><Photo id={3846508} alt="Workshop technician at a machine" className="featureImage"/></div></div>
  </Page>
}
