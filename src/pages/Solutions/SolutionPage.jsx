import { Link } from '../../components/common/Navigation/navigation.jsx'
import { Page } from '../../components/common/Layout/Layout.jsx'

export default function SolutionPage({ solution }) {
  return <Page title={solution.title} intro={solution.description}>
    <p>{solution.body}</p>
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
