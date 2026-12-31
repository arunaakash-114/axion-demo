import { Link } from '../../components/common/Navigation/navigation.jsx'
import { Page } from '../../components/common/Layout/Layout.jsx'
import MonitoringPreview from './MonitoringPreview.jsx'
import { siteHref } from '../../routes/sitePaths.js'
import './featureRows.css'

function moveFeatureGlow(event) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const row = event.currentTarget
  const canvas = row.querySelector('canvas')
  const bounds = row.getBoundingClientRect()
  canvas.style.transform = `translate(${event.clientX - bounds.left - 150}px, ${event.clientY - bounds.top - 150}px)`
  if (canvas.dataset.ready) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(2, 2)
  const glow = ctx.createRadialGradient(150, 150, 0, 150, 150, 150)
  glow.addColorStop(0, 'rgba(55, 134, 235, .13)')
  glow.addColorStop(1, 'rgba(55, 134, 235, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 300, 300)
  ctx.fillStyle = '#3269ad'
  for (let x = 6; x < 300; x += 12) {
    for (let y = 6; y < 300; y += 12) {
      ctx.globalAlpha = .24 * Math.max(0, 1 - Math.hypot(x - 150, y - 150) / 150)
      ctx.fillRect(x, y, 2, 2)
    }
  }
  canvas.dataset.ready = 'true'
}

const featureImages = {
  "/solutions/production-monitoring": {
    "Real-Time Production Monitoring": 256297,
    "Target vs Actual Production": 3862149,
    "Automatic Email Reports": 3846554,
    "Production Cost Loss Analysis": 3862153,
    "Operator Performance Tracking": 3862632,
    "Intelligent Interlock Mechanism": 257736,
    "Cycle Time Analysis": 2760243,
    "OEE & Machine Utilization": 2569839,
    "Downtime Analysis": 3862627,
    "Shift-Wise Production Analytics": 3862618,
    "Historical Performance Analysis": 3862636
  },
  "/solutions/maintenance-monitoring": {
    "Real-Time Machine Health Monitoring": 2760243,
    "Maintenance Management System": 3862618,
    "Normal & Critical Alarm Classification": 257736,
    "Real-Time Alerts & Notifications": 3862132,
    "Scheduled Maintenance": 1108101,
    "Automatic Maintenance Reminders": 3846554,
    "Alarm History & Frequency Analysis": 3862149,
    "Breakdown Maintenance Tracking": 3862627,
    "Critical Parameter Monitoring": 2569839,
    "Maintenance Performance Analytics": 3862135,
    "Digital Maintenance Records": 3862153
  },
  "/solutions/downtime": {
    "Real-Time Downtime Monitoring": 3862132,
    "Automatic Downtime Recording": 3862632,
    "Intelligent Interlock Mechanism": 257736,
    "Machine-Wise Cost Loss Analysis": 3862153,
    "Downtime Reason Classification": 3862627,
    "Planned & Unplanned Downtime Analysis": 3862135,
    "Downtime Pareto Analysis": 3862636,
    "Operator & Shift-Wise Downtime Tracking": 3862618,
    "Real-Time Alerts & Notifications": 3862149,
    "Automatic Email Reports": 3846554,
    "Historical Downtime Analysis": 3862628
  },
  "/solutions/energy-monitoring": {
    "Real-Time Energy Consumption Monitoring": 257736,
    "Machine-Wise Power Consumption Analysis": 2569839,
    "Daily, Monthly & Yearly Energy Reports": 3862636,
    "Machine-Wise Electricity Cost Analysis": 3862153,
    "Energy Cost per Component": 256297
  }
}

export default function SolutionPage({ solution }) {
  const photos = featureImages[solution.url]
  return <Page title={solution.name} intro={solution.description}>
    {solution.overview.map(line=><p key={line}>{line}</p>)}
    <MonitoringPreview url={solution.url} />
    {solution.features.length>0 && <>
      <h2 className="mt-5">Key features</h2>
      <ul className={photos ? "list-unstyled d-flex flex-column gap-3 mt-3" : "list-unstyled"}>
        {solution.features.map(feature=>{
          const [name,detail]=feature.split(' – ')
          const caption = <><strong>{name}</strong>{detail && <p className="mb-0 mt-1">{detail}</p>}</>
          if (!photos) return <li key={name} className="border-bottom py-3">{caption}</li>
          return <li key={name} className="featureRow d-flex align-items-center gap-3 rounded-3 p-2 p-sm-3"
            onPointerEnter={moveFeatureGlow} onPointerMove={moveFeatureGlow}>
            <canvas aria-hidden="true" width="600" height="600" />
            <div className="featureThumb flex-shrink-0 rounded-2 overflow-hidden">
              <img className="w-100 h-100 object-fit-cover" src={siteHref('/photos/' + photos[name] + '.jpg')} alt="" loading="lazy" />
            </div>
            <div>{caption}</div>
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
