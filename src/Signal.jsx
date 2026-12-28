const glyphs = [
  <g key="service"><circle cx="28" cy="26" r="18" opacity=".23"/>
    <circle className="signalTrace" cx="28" cy="26" r="18" pathLength="100" strokeDasharray="84 100" transform="rotate(-90 28 26)"/>
    <path d="M21 26l5 5 10-11"/></g>,
  <g key="output" strokeWidth="6">{[12,19,16,27,34].map((h,i)=>
    <path className="outputBar" key={i} d={'M'+(7+i*10)+' 43v-'+h} style={{animationDelay:100+i*90+'ms'}}/>)}</g>,
  <g key="transfer"><path d="M5 15v24h46V15" opacity=".45"/>
    <path className="sendFile" d="M28 30V6m-9 9 9-9 9 9"/></g>,
  <path key="energy" className="powerTrace" pathLength="1" d="M2 30h9l6-14 9 26L36 7l7 23h11"/>,
  <g key="stops"><circle cx="28" cy="27" r="18"/><path d="M24 3h8"/>
    <path className="clockHand" d="M28 15v12l8 4"/></g>,
  <g key="order"><rect x="4" y="6" width="48" height="40" rx="5"/>
    {[16,26,36].map((y,i)=><path key={y} className="taskLine" style={{animationDelay:100+i*130+'ms'}} d={'M12 '+y+'h2m6 0h22'}/>)}</g>,
  <g key="alert"><rect x="14" y="4" width="28" height="44" rx="5"/><path d="M25 42h6"/>
    <g className="notifyMark"><circle cx="37" cy="17" r="11" fill="#101714"/><path d="M32 17l4 4 6-8"/></g></g>
]

export default function Signal({index,example}){
  const [name,value]=example
  return <div className="signal">
    <svg viewBox="0 0 56 52" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[index]}
    </svg>
    <div><span>Example · {name}</span><strong>{value}</strong></div>
  </div>
}
