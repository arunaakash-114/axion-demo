export function enableTilt(){
  const surfaces=document.querySelectorAll('.sceneGrid a,.gallery,.postCard .ratio,.caseAnswer,.teamImage,.scenarioGrid>div,.videoGallery figure')
  const controller=new AbortController()
  const options={signal:controller.signal}
  let frame
  function move(event){
    if(event.pointerType!=='mouse') return
    const node=event.currentTarget
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(()=>{
      const rect=node.getBoundingClientRect()
      const x=(event.clientX-rect.left)/rect.width-.5
      const y=(event.clientY-rect.top)/rect.height-.5
      node.style.setProperty('--tilt',[-y,x,0,Math.hypot(x,y)*8+'deg'].join(' '))
    })
  }
  function reset(event){
    cancelAnimationFrame(frame)
    event.currentTarget.style.removeProperty('--tilt')
  }
  for(const node of surfaces){
    node.classList.add('tiltSurface')
    node.addEventListener('pointermove',move,options)
    node.addEventListener('pointerleave',reset,options)
  }
  return ()=>{
    cancelAnimationFrame(frame)
    controller.abort()
    for(const node of surfaces){
      node.classList.remove('tiltSurface')
      node.style.removeProperty('--tilt')
    }
  }
}
