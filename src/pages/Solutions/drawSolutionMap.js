export function drawSolutionMap(map, phase, paused) {
  const canvas = map.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const core = map.querySelector('.mapCore')
  const nodes = Array.from(map.querySelectorAll('.mapNode'))
  let width, height, cx, cy, radius, stacked, routes, wave
  let visible = false
  let frame, last = 0, selected = -1

  function measure() {
    const bounds = map.getBoundingClientRect()
    const hub = core.getBoundingClientRect()
    width = bounds.width
    height = bounds.height
    const ratio = Math.min(window.devicePixelRatio, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    radius = hub.width / 2
    cx = width / 2
    cy = hub.top - bounds.top + radius
    stacked = cy < height / 3
    wave = ctx.createLinearGradient(0, 0, width, 0)
    wave.addColorStop(0, '#469cff')
    wave.addColorStop(0.48, '#7adfff')
    wave.addColorStop(0.76, '#b699ff')
    wave.addColorStop(1, '#ff867d')

    routes = nodes.map(node => {
      const box = node.getBoundingClientRect()
      const left = box.left < bounds.left + cx
      const x = (left ? box.right : box.left) - bounds.left
      const y = box.top - bounds.top + box.height / 2
      const path = new Path2D()
      path.moveTo(cx, cy)
      if (stacked) {
        path.lineTo(cx, y)
        path.lineTo(x, y)
      } else {
        const bend = cx + (x - cx) * 0.64
        path.bezierCurveTo(bend, cy, bend, y, x, y)
      }
      return { path, x, y, left }
    })
    draw()
  }

  function draw() {
    const t = phase.current
    ctx.clearRect(0, 0, width, height)
    ctx.strokeStyle = wave
    ctx.lineWidth = 1
    for (let row = 0; row < 26; row++) {
      const depth = row / 25
      ctx.globalAlpha = 0.12 + 0.28 * depth
      ctx.beginPath()
      for (let x = 0; x <= width; x += 4) {
        const a = x / width * (stacked ? 8 : 20)
        const ripple = Math.sin(a + t + depth * 2.4) * 0.48 +
          Math.sin(a * 1.55 - t * 0.65 + depth) * 0.25 + depth * 0.55 - 0.28
        ctx.lineTo(x, cy + ripple * radius * 0.95)
      }
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    routes.forEach(({ path, x, y, left }, i) => {
      const active = selected === i
      const color = active ? '#ff9484' : left ? '#85ceff' : '#c9baff'
      ctx.strokeStyle = active ? '#ff9484' : '#58789e'
      ctx.lineWidth = active ? 2.4 : 1.4
      ctx.stroke(path)
      if (!stacked) {
        ctx.strokeStyle = color
        ctx.lineWidth = 3
        ctx.setLineDash([18, 170])
        ctx.lineDashOffset = -(t * 95 + i * 47) % 188
        ctx.stroke(path)
        ctx.setLineDash([])
      }
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(x + (left ? 4 : -4), y, active ? 5 : 3.5, 0, Math.PI * 2)
      ctx.fill()
    })
    if (stacked) {
      ctx.strokeStyle = '#a3deff'
      ctx.lineWidth = 3
      ctx.setLineDash([16, 108])
      ctx.lineDashOffset = -(t * 80) % 124
      ctx.stroke(routes.at(-1).path)
      ctx.setLineDash([])
    }
    for (const distance of [10, 24]) {
      ctx.beginPath()
      ctx.arc(cx, cy, radius + distance, 0, Math.PI * 2)
      ctx.strokeStyle = '#acd7ff66'
      ctx.lineWidth = 1
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(cx, cy, radius + 24, t, t + 1.3)
    ctx.strokeStyle = '#ff9484'
    ctx.lineWidth = 3
    ctx.stroke()
  }

  function tick(now) {
    frame = requestAnimationFrame(tick)
    if (now - last < 32) return
    phase.current += Math.min(now - last, 70) / 1000
    last = now
    draw()
  }

  function sync() {
    cancelAnimationFrame(frame)
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(tick)
  }

  function highlight() {
    selected = nodes.findIndex(node => node.matches(':hover, :focus-visible'))
    draw()
  }

  const resize = new ResizeObserver(measure)
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  measure()
  resize.observe(map)
  view.observe(map)
  document.addEventListener('visibilitychange', sync)
  const events = ['pointerover', 'pointerout', 'focusin', 'focusout']
  events.forEach(name => map.addEventListener(name, highlight))
  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    view.disconnect()
    document.removeEventListener('visibilitychange', sync)
    events.forEach(name => map.removeEventListener(name, highlight))
  }
}
