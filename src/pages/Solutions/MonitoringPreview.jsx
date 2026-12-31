import { siteHref } from '../../routes/sitePaths.js'
import './monitoringPreview.css'

const previews = {
  '/solutions/production-monitoring': {
    photo: 3862638, asset: 'Line 02', title: 'Shift output',
    metric: '224 good parts', note: '16 parts below the shift target of 240',
    label: 'Good parts per hour', values: [24, 28, 30, 26, 29, 32, 28, 27],
  },
  '/solutions/maintenance-monitoring': {
    photo: 2760241, asset: 'CNC mill 01', title: 'Machine health',
    metric: '80 h to service', note: '420 of 500 operating hours logged',
    label: 'Spindle temperature (°C)', values: [38, 42, 49, 53, 51, 56, 54, 50],
  },
  '/solutions/downtime': {
    photo: 4483775, asset: 'Material wait', title: 'Downtime',
    metric: '35 min lost', note: '7 stops averaging 5 minutes each',
    label: 'Minutes per stop', values: [4, 6, 3, 9, 5, 6, 2],
    ticks: ['01', '02', '03', '04', '05', '06', '07'],
  },
  '/solutions/energy-monitoring': {
    photo: 257700, asset: 'Batch A', title: 'Energy use',
    metric: '2.0 kWh / part', note: '360 kWh used to produce 180 parts',
    label: 'Hourly consumption (kWh)', values: [35, 42, 49, 52, 38, 54, 48, 42],
  },
}

export default function MonitoringPreview({ url }) {
  const data = previews[url]
  if (!data) return null
  const { photo, asset, title, metric, note, label, values, ticks } = data
  const peak = Math.max(...values)
  return <figure className="monitorPreview">
    <figcaption>
      <img src={siteHref('/photos/' + photo + '.jpg')} alt="" loading="lazy" />
      <span>{title} · {asset}</span>
      <strong>{metric}</strong>
      {note}
    </figcaption>
    <div className="monitorPlot">
      <span>Sample data</span>
      <strong>{label}</strong>
      <div className="monitorBars">
        {values.map((value, i) => {
          const tick = ticks?.[i] ?? String(i + 6).padStart(2, '0') + ':00'
          return <div key={tick}>
            <b>{value}</b>
            <i style={{ height: (value / peak * 72) + '%' }} />
            {tick}
          </div>
        })}
      </div>
    </div>
  </figure>
}
