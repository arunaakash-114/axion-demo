import { Link } from '../navigation'
import { Page } from '../Layout'

export default function ProgramTransfer() {
  return <Page title="Program Transfer" intro="Send the correct CNC program to the right machine.">
    <p>Select an approved revision, confirm controller compatibility and verify the received file before starting a job.</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
