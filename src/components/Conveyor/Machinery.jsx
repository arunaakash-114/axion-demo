import { memo, useId } from 'react'

const range = n => Array.from({ length: n }, (_, i) => i)

export default memo(function Machinery() {
  const id = useId()
  const ref = name => '#' + id + name
  const paint = name => 'url(' + ref(name) + ')'
  const steel = paint('steel')
  const alloy = paint('alloy')
  const blue = paint('blue')
  const ink = '#172f4b'
  const red = '#ef493b'
  const glass = paint('glass')

  return (
    <svg className="factory" viewBox="0 0 1320 330" aria-hidden="true">
      <defs>
        <clipPath id={id + 'deck'}><rect y="215" width="1168" height="51"/></clipPath>
        {Object.entries({
          steel: ['#899eb1', '#f7fafc', '#b4c4d2', '#e5edf3', '#788da2'],
          alloy: ['#fff', '#e8eff4', '#b8c9d9'],
          blue: ['#465bb5', '#2b3990', '#172953'],
          glass: ['#486882', '#243f59', '#10283e'],
          carton: ['#eabb83', '#c88d51'],
        }).map(([name, colors]) =>
          <linearGradient key={name} id={id + name} x2={name === 'steel' ? 1 : 0} y2={name === 'steel' ? 0 : 1}>
            {colors.map((color, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />)}
          </linearGradient>
        )}
        <pattern id={id + 'grid'} patternUnits="userSpaceOnUse" width="32" height="32">
          <path d="M32 0H0V32" fill="none" stroke="#bacbdd" strokeOpacity=".37"/>
        </pattern>
        <pattern id={id + 'belt'} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#3e5369"/>
          <path d="M18 0L4 16V24" stroke="#172c41" strokeWidth="3"/>
          <path d="M20 0L6 16V24" stroke="#8495a6"/>
        </pattern>
        <g id={id + 'roller'}>
          <circle r="11" fill="#0b2036"/><circle r="8.5" fill={alloy}/>
          <path d="M-7 0H7M0-7V7" stroke="#71879a" strokeWidth="2"/>
          <circle r="3.5" fill={ink}/>
        </g>
        <g id={id + 'gear'}>
          {range(12).map(i => <rect key={i} x="-3" y="-22" width="6" height="8" rx="1" transform={'rotate(' + i * 30 + ')'} fill="#9aafc3"/>)}
          <circle r="18" fill={alloy}/><circle r="13" fill={ink}/>
          <circle r="7" fill={steel}/><circle r="3" fill={ink}/>
        </g>
        <g id={id + 'lamp'}>
          <rect x="-2" y="-9" width="4" height="10" fill={ink}/>
          <rect x="-6" y="-24" width="12" height="16" rx="3" fill="currentColor" stroke={ink} strokeWidth="2"/>
          <path d="M-3-20v7" stroke="white" opacity=".6"/>
        </g>
        <g id={id + 'blank'}>
          <path d="M-24-14l9-6h45l-8 6" fill="#f1f6fa"/>
          <path d="M22-14l8-6v14l-8 6" fill="#677d92"/>
          <rect x="-24" y="-14" width="46" height="14" rx="1" fill={steel} stroke="#637b90"/>
        </g>
        <g id={id + 'housing'}>
          <path d="M-24-19l9-6h43l-8 6" fill="#8299d8"/>
          <path d="M20-19l8-6v19l-8 6" fill="#172e55"/>
          <rect x="-24" y="-19" width="44" height="19" rx="3" fill={blue}/>
          {[-16,12].map(x => <circle key={x} cx={x} cy="-9" r="4" fill={ink} stroke="#adc3e2" strokeWidth="2"/>)}
        </g>
        <g id={id + 'drive'}>
          <use href={ref('housing')}/>
          <rect x="-16" y="-32" width="33" height="14" rx="4" fill={alloy} stroke="#506780"/>
          {range(6).map(i => <path key={i} d="M0-30v11" transform={'translate(' + (i*5-13) + ')'} stroke="#738aa2" strokeWidth="2"/>)}
          <circle cy="-10" r="8" fill={steel}/><circle cy="-10" r="4" fill={ink}/>
          <path d="M-25-2h46" stroke="#8ea6ba" strokeWidth="4"/>
        </g>
        <g id={id + 'parcel'}>
          <path d="M-25-38l10-7h48l-10 7" fill="#f6cf9e"/>
          <path d="M23-38l10-7v38l-10 7" fill="#ac6d38"/>
          <rect x="-25" y="-38" width="48" height="38" fill={paint('carton')}/>
          <path d="M-5-24v-14l10-7h9L4-38v14" fill="#f9deb1"/>
          <rect x="-20" y="-19" width="19" height="13" fill="#fff"/>
          <path d="M-18-16h14m-14 3h10m-10 3h12" stroke={ink} strokeDasharray="3 1 1 1"/>
        </g>
      </defs>

      <rect width="1320" height="330" fill={paint('grid')}/>
      <path d="M0 249h1320v81H0" fill="#dde6ef"/>
      <path d="M15 301h1280l25 12H0" fill="#b4c4d5" opacity=".6"/>
      {range(5).map(i => <g key={i} transform={'translate(' + (110+i*220) + ' 0)'}>
        <path d="M-65 211v87h12v-87m106 0v87h12v-87" fill={steel} stroke="#7e94a9"/>
        <path d="M-73 301h28m90 0h28" stroke={ink} strokeWidth="7"/>
        <rect x="-48" y="262" width="96" height="28" rx="5" fill={blue}/>
        <path className="flowArrows" d="M-18 269l8 7-8 7m15-14 8 7-8 7m15-14 8 7-8 7" fill="none" stroke="#fff" strokeWidth="3"/>
      </g>)}

      {/* Feeder magazine and drive train */}
      <g transform="translate(110 0)">
        <rect x="-78" y="112" width="131" height="111" rx="5" fill={glass}/>
        <path d="M-78 112l16-11H70l-17 11" fill="#fff"/>
        <path d="M53 112l17-11v108l-17 13" fill="#7c93aa"/>
        <g data-stack="">
          {range(4).map(i => <use key={i} href={ref('blank')} y={192-i*15}/>)}
        </g>
        <path d="M-32 118v87m65-87v87" stroke={steel} strokeWidth="10"/>
        <rect x="-80" y="108" width="136" height="22" rx="3" fill={blue}/>
        <path d="M-70 116h36" stroke="white" strokeWidth="3"/>
        <use href={ref('gear')} x="-56" y="159" data-spin="1"/>
        <use href={ref('gear')} x="-56" y="199" data-spin="-1"/>
        <use href={ref('lamp')} x="40" y="108" data-light="0"/>
      </g>

      {/* Hydraulic forming press */}
      <g transform="translate(330 0)">
        <rect x="-72" y="88" width="145" height="132" fill={glass}/>
        <path d="M73 81l17-12v142l-17 12" fill="#71869e"/>
        <rect x="-34" y="47" width="68" height="46" rx="6" fill={steel}/>
        <rect x="-40" y="45" width="80" height="10" rx="3" fill={blue}/>
        <path d="M-30 59Q-86 53-65 119" fill="none" stroke={ink} strokeWidth="6"/>
        <g data-press="">
          <rect x="-17" y="67" width="34" height="83" fill={steel}/>
          <rect x="-46" y="145" width="92" height="23" rx="3" fill={alloy}/>
          <rect x="-36" y="168" width="72" height="9" fill="#63798c"/>
          {range(8).map(i => <path key={i} transform={'translate(' + (i*10-38) + ' 0)'} d="M0 157l-5 9h6l5-9" fill={ink}/>)}
        </g>
        {[-68,53].map(x => <rect key={x} x={x} y="101" width="16" height="121" fill={steel}/>)}
        <path d="M-76 81l17-12H90L73 81" fill="#c2d0e9"/>
        <rect x="-76" y="81" width="149" height="38" rx="3" fill={blue}/>
        <rect x="-60" y="92" width="49" height="13" rx="2" fill={ink}/>
        <path d="M-56 99h30" stroke="#88def0" strokeWidth="3"/>
        <use href={ref('lamp')} x="52" y="81" data-light="1"/>
      </g>

      {/* Assembly robot with two rigid links and a parallel gripper */}
      <g transform="translate(550 0)">
        <path d="M52 219l9-51h41l10 51" fill={blue}/>
        <rect x="47" y="207" width="70" height="14" rx="3" fill={steel}/>
        <use href={ref('lamp')} x="108" y="199" data-light="2"/>
        <path data-hose="" fill="none" stroke="#1b3047" strokeWidth="5"/>
        {[0,1].map(i => <g data-link="" key={i}>
          <path d="M0-16L94-11V11L0 16Z" fill={i ? alloy : red} stroke={ink} strokeWidth="2"/>
          <path d="M20-9L77-6" stroke="white" strokeWidth="3" opacity=".5"/>
          <path d="M25 5H70" stroke={ink} strokeWidth="4" opacity=".5"/>
          <circle r="19" fill={ink}/><circle r="14" fill={steel}/><circle r="7" fill={blue}/>
        </g>)}
        <g data-wrist="">
          <circle cy="-14" r="12" fill={steel} stroke={ink} strokeWidth="3"/>
          <rect x="-31" y="-7" width="62" height="10" rx="3" fill={red}/>
          {[-1,1].map(side => <path data-jaw="" key={side} d="M0 0v13" stroke={ink} strokeWidth="5"/>)}
        </g>
      </g>

      {/* Optical gate */}
      <g transform="translate(770 0)">
        <rect x="-80" y="112" width="160" height="110" fill={glass}/>
        <path d="M80 107l15-10v114l-15 11" fill="#7a91a8"/>
        <rect x="-80" y="107" width="160" height="27" rx="4" fill={alloy}/>
        <path d="M-80 107l15-10H95l-15 10" fill="white"/>
        <rect x="-24" y="126" width="48" height="21" rx="4" fill={blue}/>
        <circle cy="145" r="9" fill={ink}/><circle cy="145" r="4" fill="#93edff"/>
        <path d="M-73 134v87m146-87v87" stroke={steel} strokeWidth="13"/>
        <use href={ref('lamp')} x="61" y="107" data-light="3"/>
      </g>

      {/* Carton sealer */}
      <g transform="translate(990 0)">
        <rect x="-78" y="108" width="160" height="114" rx="4" fill={glass}/>
        <path d="M82 108l16-11v113l-16 12" fill="#71869d"/>
        <circle cx="-22" cy="83" r="31" fill="#bd8952" stroke={ink} strokeWidth="3"/>
        <circle cx="-22" cy="83" r="17" fill={alloy}/>
        <use href={ref('gear')} x="-22" y="83" data-spin="1"/>
        <path d="M8 82v32" stroke="#d59a5a" strokeWidth="6"/>
        <rect x="36" y="67" width="22" height="66" rx="4" fill={steel}/>
        <use href={ref('lamp')} x="72" y="108" data-light="4"/>
      </g>

      {/* Conveyor deck and return rollers */}
      <g clipPath={paint('deck')}>
      <rect y="216" width="1320" height="49" rx="7" fill={ink}/>
      <rect y="216" width="1320" height="24" fill={paint('belt')}/>
      {range(39).map(i => <use key={i} href={ref('roller')} x={15+i*30} y="249" data-spin="1"/>)}
      <path d="M0 237h1320M0 262h1320" stroke="#9aafc0" strokeWidth="5"/>
      </g>
      {range(5).map(i => <g key={i} data-item="">
        <ellipse rx="34" ry="5" fill="#0a1b32" opacity=".4"/>
        <g data-part=""><use href={ref('blank')}/></g>
      </g>)}
      <g data-scan="">
        <path fill="#62edff" opacity=".24"/>
        <path stroke="#81f6ff" strokeWidth="3"/>
      </g>
      <g transform="translate(770 80)" data-pass="">
        <circle r="15" fill="#087e5d"/><path d="M-7 0l5 5 10-11" fill="none" stroke="white" strokeWidth="3"/>
      </g>
      <g transform="translate(990 0)">
        <g data-seal="">
          <rect x="-26" y="104" width="52" height="56" fill={steel}/>
          <rect x="-42" y="146" width="84" height="22" rx="4" fill={blue}/>
        </g>
        <rect x="-81" y="106" width="165" height="31" rx="4" fill={alloy}/>
        <path d="M-80 106l16-10H98l-14 10" fill="#fff"/>
        <path d="M-68 137v92m140-92v92" stroke={steel} strokeWidth="16"/>
        <rect x="-53" y="139" width="108" height="89" rx="3" fill="#203857" opacity=".49" stroke="#a8d4e8"/>
        <path d="M-45 146l26 75h11l-26-75" fill="white" opacity=".13"/>
        <rect x="-67" y="115" width="47" height="11" fill={ink}/>
        <path d="M-62 121h26" stroke="#9ce5ef" strokeWidth="3"/>
      </g>

      {/* Loading dock and truck */}
      <g transform="translate(1210 0)">
        <ellipse cx="21" cy="301" rx="99" ry="8" fill="#899fb5" opacity=".6"/>
        <path d="M-107 222v79h12v-79" fill={steel}/>
        <path d="M-113 301h24" stroke={ink} strokeWidth="7"/>
        <path d="M-60 227V106l16-12H40v134" fill={glass}/>
        <rect x="-50" y="105" width="95" height="135" rx="3" fill={alloy}/>
        <path d="M-50 105l14-11h96l-15 11" fill="white"/>
        {range(9).map(i => <path key={i} d="M-44 114h83" transform={'translate(0 ' + i*12 + ')'} stroke="#879bb3" opacity=".55"/>)}
        <rect x="-50" y="197" width="95" height="23" fill={blue}/>
        <path d="M-20 208h35m-7-7 8 7-8 7" stroke="white" fill="none" strokeWidth="3"/>
        <path d="M45 240V140h36l22 50v50" fill={red}/>
        <path d="M52 151h24l14 35H52" fill={glass} stroke={ink} strokeWidth="3"/>
        <path d="M55 198h12m-15 14h44" stroke={ink} strokeWidth="4"/>
        <rect x="-58" y="236" width="165" height="32" rx="4" fill={ink}/>
        <rect x="10" y="246" width="31" height="26" rx="5" fill={steel}/>
        <path d="M-50 243h150" stroke="#637d98" strokeWidth="3"/>
        <rect x="89" y="225" width="15" height="9" fill="#ffe3a2"/>
        {[-23,73].map(x => <g key={x} transform={'translate(' + x + ' 276)'}>
          <circle r="25" fill="#142437"/><circle r="15" fill={steel}/><circle r="7" fill={ink}/>
        </g>)}
        <use href={ref('lamp')} x="-31" y="105" data-light="5"/>
      </g>
    </svg>
  )
})
