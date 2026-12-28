import { Link } from '../navigation'
import { useState } from 'react'
import { Page } from '../Layout'
export default function ROICalculator(){
  const [values,setValues]=useState([10,100,5000])
  const [hours,rate,cost]=values.map(Number)
  const valid=values.every(v=>v!=='' && Number(v)>=0) && cost>0
  const savings=12*hours*rate
  const format=n=>n.toLocaleString(undefined,{maximumFractionDigits:2})
  return <Page title="ROI Calculator" intro="Enter your estimates using the same currency for both amounts.">
    {['Hours recovered per month','Value per hour','Total first-year cost'].map((label,i)=>
      <label key={label}>{label}<input type="number" min="0" step="any" value={values[i]} onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/></label>)}
    <h2 aria-live="polite">{valid?'First-year ROI '+((savings-cost)/cost*100).toFixed(1)+'%':'Enter nonnegative values and a cost above zero.'}</h2>
    <p>ROI equals annual savings minus first-year cost, divided by first-year cost.</p>
    {valid && <div className="row gy-3 mb-5" aria-live="polite">
      {[['Annual value recovered',format(savings)],['First-year net benefit',format(savings-cost)],['Hours needed per month to break even',rate?format(cost/(12*rate)):'No return at this rate']].map(([label,value])=>
        <div className="col-lg-4" key={label}><div className="panel h-100 text-break"><h3 className="fs-5">{label}</h3><strong className="fs-3">{value}</strong></div></div>)}
    </div>}
    {valid && <div className="roiCompare">
      <h3>Annual value compared with cost</h3>
      {[[savings,'Recovered value'],[cost,'First-year cost']].map(([amount,label])=>
        <div key={label}>{label} · {format(amount)}
          <div className="pilotMeter"><div style={{width:amount/Math.max(cost,savings)*100+'%'}}/></div>
        </div>)}
      <p>{savings>=cost?'The estimated value covers the first-year cost.':'Try a lower cost or check how many hours you could realistically recover.'}</p>
    </div>}
    <small>Calculation guide</small><h2>How to choose your inputs</h2>
    <p><strong>Recovered hours.</strong> Start with recorded downtime for a typical month. Include only the portion you expect to eliminate and can use for productive work.</p>
    <p><strong>Hourly value.</strong> Estimate what an extra hour contributes after additional material and operating costs. Avoid counting the same benefit twice.</p>
    <p><strong>First-year cost.</strong> Add setup, equipment, training and the first twelve months of recurring fees.</p>
    <div className="panel"><h3>Worked example</h3>
      <p>Recovering 10 hours each month at 100 per hour gives 12,000 over a year. With first-year costs of 5,000, the net benefit is 7,000 and the estimated ROI is 140%. The example assumes the same gain every month.</p>
      <button className="primary mt-3" onClick={()=>setValues([10,100,5000])}>Use example values</button>
    </div>
    <Link className="d-inline-block mt-4" href="/solutions/downtime">Find recoverable downtime →</Link>
  </Page>
}

