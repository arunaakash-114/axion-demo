import { Link } from '../navigation'
import { Page } from '../Layout'

export default function MobileApplications() {
  return <Page title="Mobile Applications" intro="Follow machine status and respond to alerts on the go.">
    <p>Review exceptions by line, check the latest event and coordinate with the operator responsible for the machine.</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
