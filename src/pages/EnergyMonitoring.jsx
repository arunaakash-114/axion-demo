import { Link } from '../navigation'
import { Page } from '../Layout'

export default function EnergyMonitoring() {
  return <Page title="Energy Monitoring" intro="See how much power each machine uses per part.">
    <p>Match meter readings with part counts. Compare active and idle consumption to find avoidable energy costs.</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
