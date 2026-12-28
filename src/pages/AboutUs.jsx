import { Link } from '../navigation'
import { Page } from '../Layout'
export default function AboutUs(){
  return <Page title="About Us" intro="Axion brings production, maintenance and energy data together for manufacturing teams.">
    <p>Our goal is to help operators and managers answer three questions during every shift. Which machines are running? Where is time being lost? What needs attention next?</p>
    <Link href="/solutions">Explore our solutions →</Link>
  </Page>
}
