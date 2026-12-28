// The native SVG remains at the exact click point. Only the water rings are animated.
export function pointerWaves(){
  const mouse=matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)')
  const waves=new Set()
  let previous

  function emit(event, pressed=false){
    if(event.pointerType!=='mouse' || !mouse.matches) return
    if(event.target.closest('input,textarea,select,video,iframe,[contenteditable]')) return
    const {clientX:x,clientY:y,timeStamp:time}=event
    const dragging=Boolean(event.buttons & 1)
    if(!pressed && previous){
      const distance=Math.hypot(x-previous.x,y-previous.y)
      if(time-previous.time<(dragging?55:85) || distance<(dragging?9:18)) return
    }
    previous={x,y,time}
    const layer=event.target.closest('dialog[open]') || document.body
    const ring=document.createElement('span')
    ring.setAttribute('aria-hidden','true')
    ring.className='pointerWave'+(pressed?' burst':dragging?' drag':'')
    ring.style.left=x+'px'
    ring.style.top=y+'px'
    layer.append(ring)
    waves.add(ring)
    ring.addEventListener('animationend',()=>{
      waves.delete(ring)
      ring.remove()
    },{once:true})
    if(waves.size>14){
      const oldest=waves.values().next().value
      oldest.remove()
      waves.delete(oldest)
    }
  }
  function move(event){emit(event)}
  function down(event){if(event.button===0) emit(event,true)}
  function clear(){
    previous=undefined
    for(const ring of waves) ring.remove()
    waves.clear()
  }
  document.addEventListener('pointermove',move,{passive:true})
  document.addEventListener('pointerdown',down,{passive:true})
  window.addEventListener('blur',clear)
  mouse.addEventListener('change',clear)
  return ()=>{
    document.removeEventListener('pointermove',move)
    document.removeEventListener('pointerdown',down)
    window.removeEventListener('blur',clear)
    mouse.removeEventListener('change',clear)
    clear()
  }
}
