import {useEffect, useSyncExternalStore} from 'react'

const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribe(listener){
  preference.addEventListener('change',listener)
  return ()=>preference.removeEventListener('change',listener)
}

export function useReducedMotion(){
  return useSyncExternalStore(subscribe,()=>preference.matches)
}

const revealTargets = [
  '.sceneGrid a','.projectInvite','.postCard','.storyText img','.legalItem',
  '.featureImage','.videoGallery figure','.gallery','.showcase','.content .panel',
  '.contactMap','.contactQuestions','.caseStudy li','.caseAnswer','.scenarioGrid',
  '.soft .border-top','.contactResources .row a','.teamImage','.feature img',
  '.roiNotes','.aboutIntro','.footerGrid'
].join(',')

export function useMotion(){
  const reduced = useReducedMotion()
  useEffect(()=>{
    const links = Array.from(document.querySelectorAll('.contents a[href^="#"],.legalIndex a[href^="#"]'))
    if(!links.length) return
    const sections = links.map(link=>document.getElementById(link.hash.slice(1)))
    let active
    let frame
    function update(){
      frame = undefined
      const marker = Math.max(124,window.innerHeight*.32)
      const index = sections.findLastIndex(section=>section && section.getBoundingClientRect().top<=marker)
      const next = links[index]
      if(next===active) return
      active?.removeAttribute('aria-current')
      next?.setAttribute('aria-current','location')
      active=next
    }
    function schedule(){
      if(!frame) frame=requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    return ()=>{
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',schedule)
      window.removeEventListener('resize',schedule)
    }
  },[])

  useEffect(()=>{
    if(reduced || !window.IntersectionObserver) return
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting) continue
        entry.target.classList.add('entered')
        observer.unobserve(entry.target)
      }
    },{rootMargin:'0px 0px -4% 0px'})
    for (const element of document.querySelectorAll(revealTargets)){
      element.classList.add('reveal')
      observer.observe(element)
    }
    return ()=>observer.disconnect()
  },[reduced])

  useEffect(()=>{
    if(reduced || !matchMedia('(hover:hover) and (pointer:fine)').matches) return
    function clickRing(event){
      if(event.pointerType!=='mouse'||event.button!==0||!event.target.closest('button,a,summary')) return
      const ring=document.createElement('span')
      ring.className='clickRing'
      ring.setAttribute('aria-hidden','true')
      ring.style.left=event.clientX+'px'
      ring.style.top=event.clientY+'px'
      document.body.append(ring)
      setTimeout(()=>ring.remove(),400)
    }
    document.addEventListener('pointerdown',clickRing)
    return ()=>document.removeEventListener('pointerdown',clickRing)
  },[reduced])
}
