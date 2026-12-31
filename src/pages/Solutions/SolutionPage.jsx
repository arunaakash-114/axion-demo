import { Link } from '../../components/common/Navigation/navigation.jsx'
import { Page } from '../../components/common/Layout/Layout.jsx'
import MonitoringPreview from './MonitoringPreview.jsx'

export default function SolutionPage({ solution }) {
  return <Page title={solution.name} intro={solution.description}>
    {solution.overview.map(line=><p key={line}>{line}</p>)}
    <MonitoringPreview url={solution.url} />
    {solution.features.length>0 && <>
      <h2 className="mt-5">Key features</h2>
      <ul className="list-unstyled">
        {solution.features.map(feature=>{
          const [name,detail]=feature.split(' – ')
          return <li key={name} className="border-bottom py-3">
            <strong>{name}</strong>{detail && <p className="mb-0 mt-1">{detail}</p>}
          </li>
        })}
      </ul>
    </>}
    <h2 className="mt-5">Business benefits</h2>
    <ul className="list-unstyled mb-4">
      {solution.benefits.map(item=><li key={item} className="d-flex gap-2 py-2">
        <i aria-hidden="true" className="bi bi-check-circle text-danger"/>{item}
      </li>)}
    </ul>
    {solution.closing && <p><strong>{solution.closing}</strong></p>}
    <Link href="/solutions">View all solutions →</Link>
  </Page>
}
