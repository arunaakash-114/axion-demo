import { Link } from '../navigation'
import { Page } from '../Layout'

export default function Downtime() {
  return <Page title="Downtime" intro="Find the stops that cost the most production time.">
    <p>Record the start and end of each stop. Group lost minutes by cause to prioritize fixes during shift reviews.</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
