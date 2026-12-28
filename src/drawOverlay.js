const tau=Math.PI*2
const points=[[.06,.7],[.23,.43],[.4,.67],[.56,.29],[.73,.53],[.92,.22],[.84,.85],[.28,.1]]
const links=[[0,1],[1,2],[2,3],[3,4],[4,5],[4,6],[1,7],[7,3],[2,6],[1,3]]

export function drawOverlay(ctx,effect,w,h,t,drift){
  const size=Math.min(w,h)
  function dot(x,y,r,alpha){
    ctx.globalAlpha=alpha
    ctx.beginPath()
    ctx.arc(x,y,r,0,tau)
    ctx.fill()
  }
  function line(x,y,u,v,alpha){
    ctx.globalAlpha=alpha
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.lineTo(u,v)
    ctx.stroke()
  }
  ctx.save()
  ctx.fillStyle=ctx.strokeStyle='#ff8277'
  if(effect==='network'){
    const nodes=points.map(([x,y],i)=>[
      w*(x+.028*Math.sin(t+i)+drift*.02),h*(y+.045*Math.cos(t+i))
    ])
    links.forEach(([a,b],i)=>{
      const [x,y]=nodes[a], [u,v]=nodes[b]
      const p=(t*.45+i*.37)%1
      line(x,y,u,v,.45)
      dot(x+(u-x)*p,y+(v-y)*p,2,.95)
    })
    for(const [x,y] of nodes){
      dot(x,y,10,.22)
      dot(x,y,4,1)
    }
  }else if(effect==='growth'){
    // Decorative trend with a travelling highlight, independent of calculator data.
    const levels=[.86,.78,.81,.65,.69,.52,.55,.36]
    const step=w*.84/(levels.length-1)
    const sweep=(t*.28+drift*.04+1)%1
    ctx.lineWidth=2
    levels.forEach((level,i)=>{
      const x=w*.08+step*i
      const y=h*level
      ctx.globalAlpha=.17
      ctx.fillRect(x-step*.18,y,step*.36,h*.94-y)
      if(i){
        const prev=h*levels[i-1]
        line(x-step,prev,x,y,.86)
        const p=sweep*(levels.length-1)-i+1
        if(p>=0 && p<1){
          const u=x-step+step*p, v=prev+(y-prev)*p
          dot(u,v,13,.24)
          dot(u,v,5,1)
        }
      }
      dot(x,y,3,1)
    })
  }else if(effect==='scanner'){
    const x=w*(.5+.42*Math.sin(t+drift*.25))
    const gradient=ctx.createLinearGradient(x-45,0,x+45,0)
    gradient.addColorStop(0,'#ff827700')
    gradient.addColorStop(.5,'#ff827755')
    gradient.addColorStop(1,'#ff827700')
    ctx.fillStyle=gradient
    ctx.fillRect(x-45,0,90,h)
    line(x,0,x,h,.85)
    for(const a of [1,-1]) for(const b of [1,-1]){
      const u=x+a*size*.12,v=h*(.5+b*.17)
      ctx.lineWidth=2
      line(u,v,u-a*12,v,1)
      line(u,v,u,v-b*12,1)
    }
  }else{
    ctx.translate(w*(.62+drift*.05),h*.5)
    const radius=size*.4
    for(let i=1;i<=3;i++){
      ctx.globalAlpha=.46
      ctx.beginPath()
      ctx.arc(0,0,radius*i/3,0,tau)
      ctx.stroke()
    }
    const angle=t*1.45
    for(let i=0;i<5;i++){
      const a=i*2.4, r=radius*(.35+.13*i)
      const fade=1-((angle-a+tau*2)%tau)/tau
      dot(r*Math.cos(a),r*Math.sin(a),4,fade)
    }
    ctx.rotate(angle)
    if(ctx.createConicGradient){
      const glow=ctx.createConicGradient(0,0,0)
      glow.addColorStop(.83,'#ff827700')
      glow.addColorStop(1,'#ff827766')
      ctx.fillStyle=glow
      dot(0,0,radius,1)
    }
    line(0,0,radius,0,.9)
  }
  ctx.restore()
}
