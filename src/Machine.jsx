export default function Machine({accent='#205bf5',label='CNC MILL • 01'}){
  return <svg viewBox="0 0 500 400" role="img" aria-label={label}>
    <path fill="#c7d8f6" d="M10 300l300-55 180 55-300 86z"/>
    <g stroke="#152e56" strokeWidth="2" strokeLinejoin="round">
      <path fill="#95aed0" d="M55 288l275 62 110-52v-30H55z"/>
      <path fill="#afc5e2" d="M330 350V116l110-47v229z"/>
      <path fill="white" d="M40 73l110-39 290 35-110 47z"/>
      <g transform="matrix(1 .15 0 1 40 73)">
        <rect width="290" height="222" fill="#f8fbff"/>
        <rect y="184" width="290" height="38" fill={accent}/>
        <rect x="21" y="26" width="180" height="158" fill="#d6e3f6"/>
        <rect x="34" y="41" width="154" height="99" rx="6" fill="#142b4c"/>
        <path fill="#90b4e3" d="M84 42h54v43h-16v17h-21V85H84zM53 122h110v17H53z"/>
        <path stroke="white" d="M111 102v15"/>
        <path stroke="#fff" opacity=".25" strokeWidth="12" d="M73 46L42 113M169 46l-39 87"/>
        <path strokeWidth="6" d="M111 26v158M168 156h20"/>
        <rect x="213" y="35" width="66" height="107" fill="#233f67"/>
        <rect x="220" y="43" width="52" height="43" fill="#adeaff"/>
        <path stroke={accent} fill="none" d="M222 75l14-19 9 12 12-12 12 8"/>
        {[98,109,120].map(y=><path key={y} stroke="white" strokeDasharray="5" strokeWidth="5" d={'M223 '+y+'h29'}/>)}
        <circle cx="265" cy="115" r="7" fill="#ff7352"/>
      </g>
      {[0,8,16,24,32].map(y=><path key={y} d={'M371 '+(160+y)+'l50-22'}/>)}
      <path d="M306 91V42" strokeWidth="6"/>
      <rect x="296" y="22" width="20" height="35" rx="6" fill="#31d7a1"/>
    </g>
    <rect x="12" y="310" width="183" height="48" rx="9" fill="white"/>
    <circle cx="32" cy="334" r="6" fill={accent}/>
    <text x="48" y="339" fontSize="14" fontWeight="bold" fill="#162d52">{label}</text>
  </svg>
}
