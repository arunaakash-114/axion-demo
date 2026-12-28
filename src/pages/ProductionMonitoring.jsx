import { Link } from '../navigation'
import { Page } from '../Layout'

export default function ProductionMonitoring() {
  return <Page title="Production Monitoring" intro="Compare actual output with shift targets as work progresses.">
    <p>Count finished parts, separate rejects and compare cycle times across machines to locate production bottlenecks.</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
