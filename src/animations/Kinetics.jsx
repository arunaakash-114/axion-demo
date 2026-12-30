import {drawOverlay} from './drawOverlay.js'
import {Fragment, useEffect, useRef} from 'react'
import {useReducedMotion} from '../hooks/useMotion.js'

export function Words({children, offset=0}){
  return children.split(' ').map((word,i)=><Fragment key={i}>
    {i>0 && ' '}<span className="motionWord" style={{'--beat':i+offset}}>{word}</span>
  </Fragment>)
}

export function WaveField({effect,color='#ffffff'}){
  const canvas = useRef(null)
  const reduced = useReducedMotion()
  useEffect(()=>{
    if(reduced || !window.IntersectionObserver || !window.ResizeObserver) return
    const node = canvas.current
    const ctx = node.getContext('2d')
    if(!ctx) return
    // Draw only visible fields, capped at 30 fps.
    let width, height, frame, visible=false, last=0, phase=0
    let target=0, drift=0
    function resize(){
      width=node.clientWidth
      height=node.clientHeight
      const ratio=Math.min(devicePixelRatio,1.5)
      node.width=width*ratio
      node.height=height*ratio
      ctx.setTransform(ratio,0,0,ratio,0,0)
    }
    function draw(time){
      frame=requestAnimationFrame(draw)
      if(time-last<33 || !width) return
      phase+=Math.min(time-last,60)*.00075
      last=time
      drift+=(target-drift)*.065
      ctx.clearRect(0,0,width,height)
      if(effect) return drawOverlay(ctx,effect,width,height,phase,drift,color)
      ctx.fillStyle=color
      for(let row=0;row<16;row++){
        const depth=row/16
        ctx.globalAlpha=.12+.36*depth
        const size=.95+depth
        for(let x=0;x<width;x+=10){
          const angle=x/width*7+drift
          const ripple=Math.sin(angle+phase+depth*2)*.16+Math.sin(angle*1.6-phase)*.08
          ctx.fillRect(x,height*(.33+depth*.42+ripple),size,size)
        }
      }
    }
    function sync(){
      cancelAnimationFrame(frame)
      if(visible && !document.hidden) frame=requestAnimationFrame(draw)
    }
    function move(e){target=(e.clientX/innerWidth-.5)*1.8}
    const bounds=new ResizeObserver(resize)
    const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; sync()})
    bounds.observe(node)
    view.observe(node)
    document.addEventListener('visibilitychange',sync)
    window.addEventListener('pointermove',move)
    return ()=>{
      bounds.disconnect()
      view.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange',sync)
      window.removeEventListener('pointermove',move)
    }
  },[reduced,effect,color])
  return reduced ? null : <canvas className={effect ? "coverMotion" : "waveField"} aria-hidden="true" ref={canvas}/>
}
