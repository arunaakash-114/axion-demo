const clamp = value => Math.max(0, Math.min(value, 1))
const smooth = value => {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}
const translate = (node, x, y) => node.setAttribute('transform', 'translate(' + x + ' ' + y + ')')
const windowAt = (distance, width, ramp) => smooth((width - Math.abs(distance)) / ramp)
const productGap = 288
const robotX = 550

// Five carriers travel 1440 SVG units per loop. The return path is inside the dock.
export function animateLine(root) {
  const find = selector => root.querySelector(selector)
  const all = selector => Array.from(root.querySelectorAll(selector))
  const belt = find('pattern[id$="belt"]')
  const prefix = '#' + belt.id.slice(0, -4)
  const parts = all('[data-item]').map(item => ({
    item, part: item.querySelector('[data-part]'), shape: item.querySelector('use'),
  }))
  const rollers = all('[data-spin]').map(node => ({
    node, x: node.getAttribute('x'), y: node.getAttribute('y'), sign: Number(node.dataset.spin),
  }))
  const lamps = all('[data-light]')
  const stack = find('[data-stack]')
  const press = find('[data-press]')
  const seal = find('[data-seal]')
  const scan = find('[data-scan]')
  const pass = find('[data-pass]')
  const hose = find('[data-hose]')
  const wrist = find('[data-wrist]')
  const links = all('[data-link]')
  const jaws = all('[data-jaw]')

  // Solve both 94-unit links from the fixed shoulder to the moving wrist.
  function moveArm(distance) {
    const grip = windowAt(distance, 58, 10)
    const lift = windowAt(distance, 47, 34)
    const returning = smooth((Math.abs(distance) - 58) / 86)
    const x = Math.max(-58, Math.min(58, distance)) * (1 - returning)
    const y = 187 - 38 * lift - 12 * smooth((distance + 12) / 24) * (1 - returning) - 45 * (1 - grip)
    const dx = x - 82
    const dy = y - 170
    const length = Math.hypot(dx, dy)
    const offset = Math.sqrt(94 ** 2 - length ** 2 / 4) / length
    const elbowX = 82 + dx / 2 - dy * offset
    const elbowY = 170 + dy / 2 + dx * offset
    function link(node, ax, ay, bx, by) {
      const angle = Math.atan2(by - ay, bx - ax) * 180 / Math.PI
      node.setAttribute('transform', 'translate(' + ax + ' ' + ay + ') rotate(' + angle + ')')
    }
    link(links[0], 82, 170, elbowX, elbowY)
    link(links[1], elbowX, elbowY, x, y)
    hose.setAttribute('d', 'M95 175 Q115 ' + (elbowY - 34) + ' ' + elbowX + ' ' + elbowY)
    translate(wrist, x, y + 14)
    jaws.forEach((jaw, i) => translate(jaw, (i ? 1 : -1) * (34 - 8 * grip), 0))
  }

  return function render(ms) {
    const travel = ms * 0.048 + 220
    const nearest = station => {
      const distance = travel + 110 - station
      return distance - Math.round(distance / productGap) * productGap
    }
    belt.setAttribute('patternTransform', 'translate(' + travel % 24 + ' 0)')
    for (const { node, x, y, sign } of rollers) {
      node.setAttribute('transform', 'rotate(' + (sign * travel * 5) + ' ' + x + ' ' + y + ')')
    }
    const feed = nearest(110)
    translate(stack, 0, 15 * (smooth((feed + 20) / 20) - smooth((feed - 15) / 50)))
    translate(press, 0, 25 * windowAt(nearest(330), 45, 36))
    translate(seal, 0, 16 * windowAt(nearest(990), 48, 40))
    moveArm(nearest(robotX))

    parts.forEach(({ item, part, shape }, index) => {
      const offset = (travel + index * productGap) % 1440
      const x = 110 + offset
      const visible = x < 1200
      item.style.display = visible ? '' : 'none'
      if (!visible) return
      const drop = smooth(offset / 18)
      translate(item, x, 225)
      item.style.opacity = clamp(offset / 4)
      translate(part, 0, -38 * windowAt(x - robotX, 47, 34) - 19 * (1 - drop))
      const model = x < 330 ? 'blank' : x < robotX ? 'housing' : x < 990 ? 'drive' : 'parcel'
      if (shape.getAttribute('href') !== prefix + model) shape.setAttribute('href', prefix + model)
    })

    const inspect = nearest(770)
    const beam = 770 + inspect * 1.5
    scan.style.opacity = windowAt(inspect, 42, 7)
    scan.children[0].setAttribute('d', 'M770 145L' + (beam - 9) + ' 222h18Z')
    scan.children[1].setAttribute('d', 'M' + beam + ' 189v33')
    const passed = inspect > 36 && inspect < 124
    pass.style.opacity = passed ? 1 : 0
    lamps.forEach((lamp, i) => {
      const distance = nearest(i === 5 ? 1150 : 110 + 220 * i)
      const active = Math.abs(distance) < 58 || (i === 3 && passed)
      const color = i === 3 && passed ? '#25cb89' : active ? '#ffb340' : '#9bafc3'
      if (lamp.getAttribute('color') !== color) {
        lamp.setAttribute('color', color)
      }
    })
  }
}
