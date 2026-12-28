import {Words} from '../Kinetics'
import {useState} from 'react'
import {Link} from '../navigation'
import './roi.css'

const example = [10,2500,125000]
const currencies = { INR:'₹', USD:'$', EUR:'€', GBP:'£' }
const inputs = [
  ['Hours recovered per month','Count only downtime you can turn into productive hours.',40,1],
  ['Value per hour','Use the additional value after materials and running costs.',10000,100],
  ['First-year cost','Include equipment, setup, training and recurring fees.',500000,1000]
]

function calculate(hours, rate, cost){
  const monthly = hours*rate
  const annual = monthly*12
  const net = annual-cost
  return {monthly,annual,net,roi:net/cost*100}
}

function ReturnChart({monthly,cost,money}){
  const [focus,setFocus]=useState(null)
  const annual=monthly*12
  const max=Math.max(annual,cost)
  const position=n=>100-90*n/max
  const months=Array.from({length:13},(_,i)=>i)
  const month=focus??12
  const end=position(annual)
  const target=position(cost)
  return <div className="returnChart">
    <div className="chartLabels">
      <span>Month {month} · {money(month*monthly)}</span>
      <span>Cost · {money(cost)}</span>
    </div>
    <div className="chartPlot" onMouseLeave={()=>setFocus(null)}>
      <svg viewBox="0 0 480 110" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="valueFill" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#ff8277" stopOpacity=".38"/><stop offset="1" stopColor="#ff8277" stopOpacity=".02"/>
        </linearGradient></defs>
        {[10,40,70,100].map(y=><path key={y} stroke="#ffffff20" d={'M0 '+y+'h480'}/>)}
        <path d={`M0 100L480 ${end}V100Z`} fill="url(#valueFill)"/>
        <path d={`M0 ${target}H480`} stroke="#dee4ef" strokeDasharray="6 5"/>
        <path className="valueLine" d={`M0 100L480 ${end}`} pathLength="1" stroke="#ff8277" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
      </svg>
      <span className="chartMarker" style={{left:month/12*100+'%',top:position(month*monthly)/1.1+'%'}}/>
      {months.map(i=><button key={i} type="button" aria-label={'Month '+i+', recovered value '+money(i*monthly)}
        onFocus={()=>setFocus(i)} onBlur={()=>setFocus(null)} onMouseEnter={()=>setFocus(i)} onClick={()=>setFocus(i)}
        style={{left:i/12*100+'%'}}/>)}
    </div>
    <div className="chartMonths">{[0,3,6,9,12].map(i=><span key={i}>{i} mo</span>)}</div>
  </div>
}

export default function ROICalculator(){
  const [values,setValues]=useState(example)
  const [currency,setCurrency]=useState('INR')
  const [hours,rate,cost]=values.map(Number)
  const invalid=values.map((value,i)=>value==='' || !Number.isFinite(+value) || +value<0 || (i===2 && +value<0.01) || +value>1e12)
  const valid=!invalid.some(Boolean)
  const {monthly,annual,net,roi}=valid?calculate(hours,rate,cost):{}
  const format=new Intl.NumberFormat(currency==='INR'?'en-IN':'en-US',{style:'currency',currency,minimumFractionDigits:0,maximumFractionDigits:2})
  const money=value=>format.format(value)
  const percent=value=>value.toLocaleString('en-US',{maximumFractionDigits:1,minimumFractionDigits:1})+'%'
  const update=(i,value)=>setValues(prev=>prev.map((v,j)=>i===j?value:v))
  const payback=!monthly?'No recovery':monthly<cost/12?'Over 12 months':cost/monthly<0.1?'< 0.1 month':+(cost/monthly).toFixed(1)+' mo'
  return <div className="wrap roiPage">
    <div className="roiHeader">
      <div><small>Downtime planning</small><h1><Words>ROI Calculator</Words></h1>
        <p>Estimate what recovering lost production hours could mean for your first year.</p>
      </div>
      <div className="roiActions">
        <select aria-label="Display currency" value={currency} onChange={e=>setCurrency(e.target.value)}>
          {Object.entries(currencies).map(([code,symbol])=><option key={code} value={code}>{symbol} {code}</option>)}
        </select>
        <button onClick={()=>window.print()}><i className="bi bi-printer"/> Print report</button>
      </div>
    </div>
    <Link href="#forecast" className="forecastJump"><span>First-year ROI</span><strong>{valid?percent(roi):"—"}</strong><i className="bi bi-arrow-down"/></Link>
    <div className="roiWorkspace">
      <div className="estimateInputs">
        <div className="roiBar"><h2>Your inputs</h2>
          <button className="resetEstimate" onClick={()=>{setValues(example);setCurrency('INR')}}><i className="bi bi-arrow-counterclockwise"/> Reset example</button>
        </div>
        {inputs.map(([title,hint,max,step],i)=>{
          const upper=Math.max(max,Math.ceil(Number(values[i])/step)*step)
          const size=Math.max(0,Number(values[i]))/upper*100
          return <div className="roiField" key={title}>
            <div className="roiBar">
              <label htmlFor={'estimate-'+i}>{title}</label>
              <div className="numericBox">
                {i>0 && currencies[currency]}
                <input type="number" id={'estimate-'+i} value={values[i]} min={i===2?0.01:0} step="any"
                  aria-invalid={invalid[i]} aria-describedby={'hint-'+i} onChange={e=>update(i,e.target.value)}/>
                {i===0 && 'hrs'}
              </div>
            </div>
            <input type="range" aria-label={'Adjust '+title} min="0" max={upper} step={step}
              value={values[i]||0} style={{'--filled':size+'%'}} onChange={e=>update(i,i===2?Math.max(step,+e.target.value):e.target.value)}/>
            <p id={'hint-'+i} className={invalid[i]?'fieldError':''}>{invalid[i]?
              (+values[i]>1e12?'Enter a value of 1 trillion or less.':i===2?'Enter a cost of at least 0.01.':'Enter zero or a positive number.'):hint}</p>
          </div>
        })}
        <div className="currencyNote"><i className="bi bi-info-circle"/> Currency changes the label only. No exchange rates are applied.</div>
      </div>
      <div id="forecast" className="estimateResults">
        <div className="roiBar"><small>First-year forecast</small><i className="bi bi-graph-up-arrow"/></div>
        <div aria-live="polite" aria-atomic="true">
          <h2 className="roiValue">{valid?percent(roi):'—'}</h2>
          <p>{valid?'Estimated return on investment':'Check the highlighted inputs to see your results.'}</p>
        </div>
        {valid && <>
          <div className="roiStats">
            {[['Annual value',money(annual)],['Net benefit',money(net)],['Payback',payback]].map(([label,value])=>
              <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </div>
          <ReturnChart monthly={monthly} cost={cost} money={money}/>
          <div className="roiInsight"><i className="bi bi-lightbulb"/>
            {rate?('Recover '+(Math.ceil(cost/(12*rate)*100)/100).toLocaleString('en-US',{maximumFractionDigits:2})+' hours per month to cover the first-year cost.'):'At zero hourly value, recovered time cannot offset the cost.'}
          </div>
        </>}
      </div>
    </div>
    {valid && <section className="scenarioSection">
      <small>Scenario comparison</small><h2>What if uptime changes?</h2>
      <p>Compare three levels of recovered time at the same hourly value and cost.</p>
      <div className="scenarioGrid">
        {[0.75,1,1.25].map((factor,i)=>{
          const scenario=calculate(hours*factor,rate,cost)
          return <div key={factor} className={i===1?'chosen':''}>
            <h3>{['25% fewer hours','Your estimate','25% more hours'][i]}</h3>
            <span>{+(hours*factor).toFixed(3)} hours / month</span>
            <strong>{percent(scenario.roi)} ROI</strong>
            <span>{money(scenario.net)} net benefit</span>
          </div>
        })}
      </div>
    </section>}
    <div className="roiNotes">
      <div><small>Calculation guide</small><h2>Behind the numbers</h2>
        <Link className="more" href="/solutions/downtime">Review downtime <i className="bi bi-arrow-right"/></Link>
      </div>
      <div>
        <details open><summary>How is first-year ROI calculated?</summary>
          <p>Multiply recovered hours per month by their hourly value and by 12. Subtract the first-year cost, then divide that net benefit by the cost and multiply by 100.</p>
          {valid && <p>{money(annual)} recovered − {money(cost)} cost = {money(net)} net benefit.</p>}
        </details>
        <details><summary>How should I estimate recovered hours?</summary><p>Use a typical month of stop records. If material delays total 20 hours and earlier deliveries could remove half, enter 10 hours. Include only time you can use for productive work.</p></details>
        <details><summary>What does payback assume?</summary><p>The chart starts with the entire first-year cost committed upfront. It assumes an equal amount of value recovered each month. Payback is the time until those gains equal the cost. Figures are illustrative and exclude financing and taxes.</p></details>
      </div>
    </div>
  </div>
}
