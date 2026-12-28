import { Link } from '../navigation'
import { Page } from '../Layout'

export default function MaintenanceMonitoring() {
  return <Page title="Maintenance Monitoring" intro="Plan service around machine hours and catch overdue tasks.">
    <p>Track running hours for each asset. Compare them with service intervals and assign upcoming work to the maintenance team.</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
