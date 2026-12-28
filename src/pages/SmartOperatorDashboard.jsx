import { Link } from '../navigation'
import { Page } from '../Layout'

export default function SmartOperatorDashboard() {
  return <Page title="Smart Operator Dashboard" intro="Bring job instructions, targets and alerts to one screen.">
    <p>Give operators a view of current part counts, remaining work and open issues so they can hand off a shift clearly.</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
