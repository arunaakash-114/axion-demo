import {enableTilt} from '../animations/tilt.js'
import {pointerWaves} from '../animations/pointerWaves.js'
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
  'main h2:not(.teamContent > h2, .storyCopy > h2)','.teamContent','.sceneGrid a','.projectInvite','.postCard','.storyText img','.legalItem',
  '.featureImage','.gallery','.showcase','.content .panel',
  '.contactMap','.contactQuestions','.caseStudy li','.caseAnswer','.scenarioGrid',
  '.soft .border-top','.contactResources .row a','.teamImage','.feature img',
  '.roiNotes','.aboutIntro','.footerGrid','.energyCard'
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
    if(!reduced) return pointerWaves()
  },[reduced])

  useEffect(()=>{
    if(!reduced) return enableTilt()
  },[reduced])
}
