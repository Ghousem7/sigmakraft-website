// One toy per game. Each builder fills a group (feet at y = 0, about 3.4 high)
// and returns tick(time, poke): poke jumps to 1 on a tap and runs back to 0.
import { THREE, ball, blush, box, brow, crown, cyl, eye, eyes, gem, group, mat, mouth, ring, smile, stripes, tube, add } from './kit.js'

const { sin, cos, PI, max, min } = Math
const arc = (k) => sin(min(1, max(0, k)) * PI)
const ELEPHANT = '#8fa8e8'
// tall toys get a smaller group, so the top stays in the picture
const fit = (g, k) => {
  const s = group(g)
  s.scale.setScalar(k)
  return s
}

function mascot(g) {
  const s = group(g, [0, 0.1, 0])
  const blue = '#1f9dff'
  tube(s, [[0.92, 2.72, 0], [0.5, 3.12, 0], [-0.15, 3.2, 0], [-0.78, 2.86, 0], [-0.86, 2.28, 0], [-0.4, 1.86, 0], [0.26, 1.6, 0], [0.84, 1.2, 0], [0.82, 0.62, 0], [0.24, 0.36, 0], [-0.42, 0.42, 0], [-0.92, 0.72, 0]], 0.5, blue)
  eye(s, 0.21, [-0.6, 2.92, 0.46], [-0.1, -0.15, 0])
  ring(s, 0.16, 0.042, '#1a1636', [0.12, 3.05, 0.5], [-0.1, 0.05, 0.2], PI)
  mouth(s, 0.19, [-0.27, 2.62, 0.47], [0.05, 0, 0.1])
  blush(s, 0.13, [-0.92, 2.6, 0.38])
  blush(s, 0.13, [0.38, 2.78, 0.43])
  const top = crown(s, 0.42, [-0.32, 3.92, 0], [0, 0, 0.22])
  const pad = group(s, [0.95, 0.95, 0.72], [-0.1, -0.25, -0.22])
  box(pad, 1.15, 0.62, 0.34, '#ffffff', [0, 0, 0], [0, 0, 0], 0.17)
  ball(pad, 0.33, '#ffffff', [-0.5, -0.2, 0], [0.8, 1, 0.55])
  ball(pad, 0.33, '#ffffff', [0.5, -0.2, 0], [0.8, 1, 0.55])
  box(pad, 0.34, 0.11, 0.1, '#242a55', [-0.3, 0.04, 0.17], undefined, 0.03)
  box(pad, 0.11, 0.34, 0.1, '#242a55', [-0.3, 0.04, 0.17], undefined, 0.03)
  ;[['#ff4f6d', 0.13, 0], ['#35c759', 0, -0.12], ['#ffc21a', 0, 0.12], ['#2f8bff', -0.13, 0]].forEach(([c, x, y]) => ball(pad, 0.062, c, [0.31 + x, 0.04 + y, 0.18], [1, 1, 0.6]))
  return (t, k) => {
    s.position.y = 0.1 + arc(1 - k) * 0.8
    s.rotation.y = k * k * PI * 2
    s.scale.set(1 + sin(t * 2.2) * 0.012, 1 - sin(t * 2.2) * 0.012, 1)
    top.position.y = 3.92 + arc(1 - k) * 0.55
    pad.rotation.z = -0.22 + sin(t * 2.6) * 0.07
  }
}

function puffo(g) {
  const p = group(g, [-0.5, 1.35, 0.1])
  ball(p, 1.35, '#ffbe1a')
  eyes(p, 0.36, 0.42, [0.2, 0.3, 1.14], 0.28)
  brow(p, 0.62, [-0.2, 0.83, 1.2], -0.35)
  brow(p, 0.62, [0.66, 0.83, 1.12], 0.35)
  ball(p, 0.19, '#7a1237', [0.22, -0.38, 1.28], [0.9, 1.15, 0.4])
  blush(p, 0.24, [-0.62, -0.28, 1.14])
  blush(p, 0.2, [0.92, -0.25, 0.98])
  const bricks = []
  for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 2)
    const at = [1.62 + (i % 2) * 0.72 + (row % 2) * 0.2, 0.25 + row * 0.47, -0.25]
    bricks.push([box(g, 0.68, 0.42, 0.6, i % 3 ? '#e8533f' : '#c93a32', at), at, [0.9 + (i % 3) * 0.5, 0.5 + (i % 4) * 0.5, (i % 2 ? 1 : -1) * (0.5 + i * 0.13)]])
  }
  return (t, k) => {
    const big = 1 + arc(1 - k) * 0.28
    p.scale.setScalar(big)
    p.position.y = 1.35 * big + Math.abs(sin(t * 3)) * 0.1
    p.rotation.z = -sin(t * 3) * 0.05 - arc(1 - k) * 0.16
    p.position.x = -0.5 + arc(1 - k) * 0.5
    const b = arc((1 - k) * 1.02)
    bricks.forEach(([m, at, v], i) => {
      m.position.set(at[0] + v[0] * b, at[1] + v[1] * b * 1.5, at[2] + v[2] * b)
      m.rotation.set(b * (2 + i * 0.4), b * 3, b * (i % 2 ? 2 : -2))
    })
  }
}

function zoovator(g) {
  const lift = group(g, [0, 0.25, 0])
  const gold = mat('#ffb92e', { metalness: 0.3, roughness: 0.25 })
  box(lift, 3.3, 3.2, 0.16, '#fff0cf', [0, 1.6, -0.75])
  box(lift, 3.5, 0.24, 1.8, gold, [0, 0, 0])
  box(lift, 3.5, 0.28, 1.8, gold, [0, 3.2, 0])
  ;[-1, 1].forEach((x) => box(lift, 0.22, 3.2, 1.8, gold, [x * 1.66, 1.6, 0]))
  box(lift, 1.1, 0.42, 0.2, '#3a1f5c', [0, 3.2, 0.9])
  ball(lift, 0.13, mat('#49e07a', { emissive: '#49e07a', emissiveIntensity: 0.7 }), [-0.26, 3.2, 1.0])
  ball(lift, 0.13, mat('#ff8a2b', { emissive: '#ff8a2b', emissiveIntensity: 0.5 }), [0.26, 3.2, 1.0])
  ;[-0.5, 0.5].forEach((x) => cyl(lift, 0.04, 0.04, 1.1, '#5b4a80', [x, 3.75, -0.2]))
  const crew = []
  const body = (x, z, r, c, belly) => {
    const a = group(lift, [x, 0.12, z])
    ball(a, r, c, [0, r * 0.95, 0], [1, 1.05, 0.9])
    if (belly) ball(a, r * 0.68, belly, [0, r * 0.85, r * 0.4], [1, 1.05, 0.8])
    crew.push(a)
    return a
  }
  const e = body(0, -0.15, 0.82, ELEPHANT)
  ball(e, 0.66, ELEPHANT, [0, 1.86, 0.2])
  ;[-1, 1].forEach((s) => {
    ball(e, 0.5, '#7c95da', [s * 0.82, 1.95, 0], [0.9, 1.1, 0.22], [0, s * 0.35, 0])
    ball(e, 0.34, '#ffb3c4', [s * 0.82, 1.93, 0.09], [0.9, 1.1, 0.2], [0, s * 0.35, 0])
  })
  tube(e, [[0, 1.76, 0.8], [0, 1.42, 1.02], [0.04, 1.1, 1.0], [0.16, 0.98, 1.16]], 0.15, ELEPHANT, false, 30)
  eyes(e, 0.16, 0.27, [0, 2.06, 0.75], 0.3)
  cyl(e, 0.3, 0.34, 0.36, '#d92d5b', [0, 2.6, 0.1])
  cyl(e, 0.5, 0.5, 0.06, '#d92d5b', [0, 2.44, 0.1])
  const fox = body(-1.05, 0.55, 0.42, '#ff7a30', '#fff3e0')
  ball(fox, 0.42, '#ff7a30', [0, 1.02, 0.06])
  ball(fox, 0.24, '#fff3e0', [0, 0.92, 0.34], [1.1, 0.75, 0.8])
  ball(fox, 0.06, '#1a1636', [0, 0.98, 0.53])
  ;[-1, 1].forEach((s) => cyl(fox, 0.01, 0.17, 0.42, '#ff7a30', [s * 0.25, 1.42, 0], [0, 0, -s * 0.25], 20))
  eyes(fox, 0.1, 0.17, [0, 1.12, 0.4], 0.3)
  const bun = body(-0.18, 0.95, 0.33, '#ffffff', '#5fb4ff')
  ball(bun, 0.35, '#ffffff', [0, 0.8, 0.02])
  ;[-1, 1].forEach((s) => {
    ball(bun, 0.11, '#ffffff', [s * 0.14, 1.3, -0.02], [1, 3, 0.8], [0, 0, -s * 0.12])
    ball(bun, 0.07, '#ffb3c4', [s * 0.14, 1.3, 0.05], [1, 3, 0.7], [0, 0, -s * 0.12])
  })
  eyes(bun, 0.09, 0.14, [0, 0.86, 0.3], 0.3)
  ball(bun, 0.045, '#ff7a90', [0, 0.74, 0.36])
  const lion = body(0.98, 0.6, 0.45, '#ffb03a', '#ffe0a3')
  for (let i = 0; i < 12; i++) ball(lion, 0.2, '#b5561f', [cos((i / 12) * PI * 2) * 0.44, 1.12 + sin((i / 12) * PI * 2) * 0.44, -0.02])
  ball(lion, 0.43, '#ffb03a', [0, 1.1, 0.1])
  eyes(lion, 0.1, 0.17, [0, 1.2, 0.47], 0.3)
  ball(lion, 0.18, '#fff0cf', [0, 0.98, 0.47], [1.2, 0.8, 0.6])
  ball(lion, 0.06, '#7a2b1a', [0, 1.06, 0.58])
  crown(lion, 0.2, [0, 1.75, 0.05])
  return (t, k) => {
    lift.position.y = 0.25 + (sin(t * 1.1) + 1) * 0.12 + arc(1 - k) * 0.5
    crew.forEach((a, i) => {
      const d = min(1, max(0, (1 - k) * 1.9 - i * 0.2))
      a.position.y = 0.12 + (k > 0 ? Math.abs(sin(d * PI * 2)) * 0.42 * (1 - d * 0.5) : 0)
      a.rotation.z = sin(t * 2 + i) * 0.04
    })
  }
}

function raybloom(g) {
  const snail = group(g, [-0.65, 0, 0.35])
  ball(snail, 0.34, '#ffa65c', [0.05, 0.24, 0], [4.4, 0.75, 1.15])
  tube(snail, [[0.9, 0.3, 0], [1.2, 0.7, 0], [1.28, 1.18, 0]], 0.36, '#ffa65c', false, 30)
  ball(snail, 0.44, '#ffa65c', [1.3, 1.3, 0.02])
  ;[-1, 1].forEach((s) => cyl(snail, 0.06, 0.07, 0.5, '#ffa65c', [1.3 + s * 0.2, 1.85, 0.08], [0.1, 0, -s * 0.12]))
  eyes(snail, 0.2, 0.22, [1.3, 2.16, 0.14], 0.12)
  smile(snail, 0.17, [1.38, 1.28, 0.44], [0, 0.15, 0])
  blush(snail, 0.1, [1.05, 1.2, 0.38])
  ring(snail, 0.92, 0.28, '#1fa35b', [-0.15, 1.22, 0], [0, 0, 0])
  ball(snail, 0.8, '#137a43', [-0.15, 1.22, -0.12], [1, 1, 0.3])
  const glass = add(snail, new THREE.CylinderGeometry(0.74, 0.74, 0.08, 48), new THREE.MeshPhysicalMaterial({ color: '#cfeeff', metalness: 0.15, roughness: 0.05, clearcoat: 1, emissive: '#8fd4ff', emissiveIntensity: 0.35 }), [-0.15, 1.22, 0.15], 1, [PI / 2, 0, 0])
  const flower = group(g, [1.55, 0, -0.5])
  tube(flower, [[0, 0, 0], [0.08, 0.7, 0], [0, 1.5, 0]], 0.09, '#2f9e44', false, 24)
  ;[-1, 1].forEach((s) => ball(flower, 0.3, '#43b84f', [s * 0.34, 0.62, 0], [1.2, 0.4, 0.5], [0, 0, s * 0.5]))
  const head = group(flower, [0, 2.1, 0.1], [0.05, -0.1, 0])
  const petals = []
  ;[[8, 0.62, '#e8304f', 0], [8, 0.4, '#ff5f74', 0.14]].forEach(([n, r, c, z], j) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * PI * 2 + j * 0.39
      const h = group(head, [0, 0, z], [0, 0, a])
      const inner = group(h)
      ball(inner, 0.36, c, [r, 0, 0], [1.15, 0.72, 0.3])
      petals.push(inner)
    }
  })
  ball(head, 0.3, '#ffd23d', [0, 0, 0.25], [1, 1, 0.6])
  eyes(head, 0.08, 0.11, [0, 0.05, 0.4])
  smile(head, 0.07, [0, -0.05, 0.43], undefined, 0.018)
  const sun = group(g, [-1.75, 2.95, -0.6])
  ball(sun, 0.5, mat('#ffd02e', { emissive: '#ffb300', emissiveIntensity: 0.45 }))
  for (let i = 0; i < 10; i++) cyl(sun, 0.01, 0.15, 0.34, mat('#ffb300', { emissive: '#ff9d00', emissiveIntensity: 0.4 }), [cos((i / 10) * PI * 2) * 0.72, sin((i / 10) * PI * 2) * 0.72, 0], [0, 0, (i / 10) * PI * 2 - PI / 2], 16)
  const rays = sun.children.slice(1, 11)
  eyes(sun, 0.11, 0.16, [0, 0.08, 0.44], 0.2)
  smile(sun, 0.12, [0, -0.06, 0.48], undefined, 0.025)
  const glow = new THREE.MeshBasicMaterial({ color: '#fff6b0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })
  const beam = (a, b) => {
    const A = new THREE.Vector3(...a)
    const B = new THREE.Vector3(...b)
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, A.distanceTo(B), 16), glow)
    m.position.copy(A).lerp(B, 0.5)
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())
    g.add(m)
  }
  beam([-1.6, 2.6, -0.3], [-0.8, 1.3, 0.6])
  beam([-0.8, 1.3, 0.6], [1.5, 2.1, 0.2])
  return (t, k) => {
    const b = arc(1 - k)
    glow.opacity = min(1, b * 1.6) * 0.95
    rays.forEach((c, i) => c.scale.setScalar(1 + sin(t * 3 + i) * 0.1 + b * 0.5))
    const open = 0.86 + sin(t * 1.5) * 0.04 + b * 0.5
    petals.forEach((p, i) => {
      p.scale.setScalar(open)
      p.rotation.y = -0.3 + b * 0.3 + (i % 2) * 0.05
    })
    head.rotation.z = sin(t * 1.2) * 0.1 + b * 1.2
    snail.position.x = -0.65 + sin(t * 0.8) * 0.08
    snail.scale.set(1 + sin(t * 1.6) * 0.02, 1, 1)
    glass.rotation.y = t * 0.3
  }
}

function shellfort(g) {
  const s = group(g, [-0.15, 0, 0], [0, -0.35, 0])
  const green = '#6fcf57'
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => ball(s, 0.42, green, [x * 1.02, 0.38, z * 0.85], [1.05, 0.95, 1.05]))
  const shell = group(s, [0, 0.62, 0])
  add(shell, new THREE.SphereGeometry(1.6, 48, 24, 0, PI * 2, 0, PI / 2), '#1f7a43', [0, 0, 0], [1, 0.82, 0.92])
  ring(shell, 1.52, 0.2, '#3fa95a', [0, 0.02, 0], [PI / 2, 0, 0]).scale.set(1, 0.93, 1)
  const hex = new THREE.CylinderGeometry(0.4, 0.46, 0.14, 6)
  const up = new THREE.Vector3(0, 1, 0)
  const guns = []
  const spots = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [0.82, (i / 6) * PI * 2 + 0.5])]
  spots.forEach(([r, a], i) => {
    const n = new THREE.Vector3(sin(r) * cos(a), cos(r), sin(r) * sin(a))
    const slot = group(shell, [n.x * 1.6, n.y * 1.33, n.z * 1.48])
    slot.quaternion.setFromUnitVectors(up, new THREE.Vector3(n.x, n.y * 1.2, n.z).normalize())
    add(slot, hex, ['#ffb92e', '#8b5cf6', '#ff6b4a', '#38bdf8', '#f472b6', '#a3e635', '#fb923c'][i])
    if (i === 0) {
      cyl(slot, 0.035, 0.035, 1.1, '#6b4423', [0, 0.55, 0])
      add(slot, new THREE.ConeGeometry(0.24, 0.62, 3), '#f0334b', [0.3, 0.9, 0], [1, 1, 0.3], [0, 0, -PI / 2])
      return
    }
    const gun = group(slot, [0, 0.12, 0])
    ball(gun, 0.2, '#3a3f63')
    cyl(gun, 0.12, 0.15, 0.48, '#3a3f63', [0, 0.26, 0])
    ring(gun, 0.12, 0.04, '#ffc21a', [0, 0.5, 0], [PI / 2, 0, 0])
    const shot = ball(gun, 0.11, mat('#ffdf4d', { emissive: '#ff9d00', emissiveIntensity: 0.8 }), [0, 0.5, 0])
    guns.push([gun, shot])
  })
  const head = group(s, [1.75, 0.95, 0.25], [0, 0.95, 0])
  tube(head, [[0, -0.25, -0.7], [0, -0.02, -0.2]], 0.32, green, false, 12)
  ball(head, 0.6, green, [0, 0.22, 0.12], [1, 0.95, 1.05])
  eyes(head, 0.24, 0.27, [0, 0.5, 0.56], 0.25)
  smile(head, 0.24, [0, 0.12, 0.7], [-0.1, 0, 0], 0.035)
  blush(head, 0.12, [-0.42, 0.12, 0.54])
  blush(head, 0.12, [0.42, 0.12, 0.54])
  cyl(s, 0.02, 0.2, 0.6, green, [-1.75, 0.5, 0], [0, 0, PI / 2 + 0.2], 16)
  return (t, k) => {
    head.position.y = 0.95 + sin(t * 1.7) * 0.06
    head.rotation.z = sin(t * 1.1) * 0.08
    shell.position.y = 0.62 + sin(t * 1.7) * 0.03 - arc(min(1, (1 - k) * 4)) * 0.12
    legs.forEach((l, i) => (l.position.y = 0.38 + max(0, sin(t * 2 + i * 1.6)) * 0.05))
    guns.forEach(([gun, shot], i) => {
      const q = min(1, max(0, (1 - k) * 1.8 - i * 0.12))
      const on = k > 0 && q > 0 && q < 1
      gun.scale.y = on ? 1 - arc(q * 3) * 0.35 : 1
      shot.visible = on
      shot.position.y = 0.5 + q * 3.2
      shot.scale.setScalar(0.11 * (1 + q) * (1 - q * 0.7))
    })
  }
}

function tippy(g) {
  const sea = group(g)
  const water = add(sea, new THREE.CylinderGeometry(2.35, 2.2, 0.34, 64), mat('#1687d9', { roughness: 0.12, clearcoat: 1 }), [0, 0.17, 0])
  ring(sea, 2.28, 0.1, '#ffffff', [0, 0.33, 0], [PI / 2, 0, 0])
  const boat = group(g, [0, 0.42, 0])
  const shape = new THREE.Shape()
  shape.moveTo(-1.35, 0)
  shape.lineTo(1.15, 0)
  shape.quadraticCurveTo(1.7, 0.35, 2.05, 1.2)
  shape.lineTo(1.4, 0.92)
  shape.lineTo(-1.6, 0.92)
  shape.closePath()
  add(boat, new THREE.ExtrudeGeometry(shape, { depth: 1.0, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.2, bevelSegments: 6 }), '#e5383b', [0, 0, -0.5])
  box(boat, 2.9, 0.12, 1.3, '#ffd9a0', [-0.1, 0.96, 0], undefined, 0.05)
  ;[-0.9, -0.1, 0.7].forEach((x) => ring(boat, 0.14, 0.05, '#ffd23d', [x, 0.5, 0.72]))
  eye(boat, 0.17, [1.45, 0.68, 0.66], [0, 0.2, 0])
  const cargo = []
  const put = (x, y, make, w = 1) => {
    const c = group(boat, [x, y, 0])
    make(c)
    cargo.push([c, x, y, w])
  }
  put(-1.05, 1.36, (c) => {
    box(c, 0.7, 0.7, 0.8, '#c98a4b')
    box(c, 0.74, 0.1, 0.84, '#a3692f')
    box(c, 0.1, 0.74, 0.84, '#a3692f')
  })
  put(0, 1.42, (c) => {
    box(c, 1.1, 0.5, 0.8, '#16b8a6', [0, -0.12, 0.05], undefined, 0.16)
    box(c, 1.2, 0.7, 0.3, '#12a08f', [0, 0.08, -0.3], undefined, 0.14)
  })
  put(0.95, 1.38, (c) => {
    box(c, 0.74, 0.7, 0.74, '#ff5fa2')
    box(c, 0.16, 0.73, 0.77, '#ffffff')
    ring(c, 0.13, 0.05, '#ffffff', [-0.12, 0.42, 0], [0, 0.4, 0.3])
    ring(c, 0.13, 0.05, '#ffffff', [0.12, 0.42, 0], [0, -0.4, -0.3])
  })
  put(-0.95, 2.18, (c) => {
    box(c, 0.5, 0.96, 0.5, '#7a4a2b')
    ball(c, 0.2, '#ffffff', [0, 0.2, 0.24], [1, 1, 0.2])
    box(c, 0.03, 0.14, 0.03, '#1a1636', [0, 0.26, 0.3], undefined, 0.01)
    box(c, 0.1, 0.03, 0.03, '#1a1636', [0.04, 0.2, 0.3], undefined, 0.01)
    ball(c, 0.08, '#ffc21a', [0, -0.22, 0.26], [1, 1, 0.4])
  }, 1.7)
  put(0.02, 2.22, (c) => {
    ball(c, 0.42, ELEPHANT)
    ball(c, 0.34, ELEPHANT, [0.08, 0.48, 0.14])
    ;[-1, 1].forEach((s) => ball(c, 0.24, '#7c95da', [0.08 + s * 0.4, 0.52, 0.06], [0.9, 1.1, 0.25]))
    tube(c, [[0.08, 0.42, 0.46], [0.08, 0.22, 0.58], [0.2, 0.1, 0.62]], 0.08, ELEPHANT, false, 16)
    eyes(c, 0.09, 0.14, [0.08, 0.58, 0.42], 0.25)
  }, 1.5)
  put(0.95, 2.03, (c) => {
    ball(c, 0.3, '#ffffff')
    ring(c, 0.2, 0.105, '#ff5a4e', [0, 0, 0], [0.5, 0.5, 0])
  }, 2)
  return (t, k) => {
    const tip = sin(t * 1.25) * 0.085 + (k > 0 ? sin((1 - k) * PI * 4) * 0.3 * k : 0)
    boat.rotation.z = tip
    boat.position.y = 0.4 + sin(t * 1.7) * 0.05
    cargo.forEach(([c, x, y, w]) => {
      c.position.x = x - tip * w * 0.55
      c.position.y = y + Math.abs(tip) * 0.12
      c.rotation.z = -tip * w * 0.35
    })
    water.rotation.y = t * 0.2
  }
}

function eeloop(g) {
  const loop = group(g, [0, 1.75, 0], [0.42, 0, 0.1])
  const spin = group(loop)
  const R = 1.72
  const pts = []
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * PI * 1.8
    pts.push([cos(a) * R, sin(a) * R, sin(a * 3) * 0.06])
  }
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)))
  const body = new THREE.TubeGeometry(curve, 160, 0.3, 22, false)
  const pos = body.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i <= 160; i++) {
    const c = curve.getPointAt(i / 160)
    const k = 0.16 + 0.84 * min(1, (i / 160) * 1.5)
    for (let j = 0; j <= 22; j++) {
      const n = i * 23 + j
      v.fromBufferAttribute(pos, n).sub(c).multiplyScalar(k).add(c)
      pos.setXYZ(n, v.x, v.y, v.z)
    }
  }
  body.computeVertexNormals()
  add(spin, body, mat('#2fe0e6', { emissive: '#12b5d9', emissiveIntensity: 0.35 }))
  ring(spin, R + 0.02, 0.06, mat('#ffffff', { emissive: '#bff8ff', emissiveIntensity: 0.9 }), [0, 0, 0.3], [0, 0, 0.35], PI * 1.35)
  const a = PI * 1.8
  const head = group(spin, [cos(a) * R, sin(a) * R, 0.06], [0, 0, a + PI / 2])
  const face = group(head)
  ball(face, 0.62, mat('#2fe0e6', { emissive: '#12b5d9', emissiveIntensity: 0.2 }), [0.2, 0, 0.05], [1.12, 0.95, 0.95])
  const look = group(face, [0.2, 0, 0.05])
  eyes(look, 0.25, 0.27, [0, 0.14, 0.5], 0.25)
  mouth(look, 0.2, [0, -0.22, 0.54])
  blush(look, 0.11, [-0.42, -0.14, 0.42])
  blush(look, 0.11, [0.42, -0.14, 0.42])
  ;[-1, 1].forEach((s) => add(look, new THREE.ConeGeometry(0.2, 0.62, 20), '#ff9838', [s * 0.36, 0.64, -0.12], [1, 1, 0.4], [0, 0, -s * 0.4]))
  const puff = group(loop, [-0.15, 0.1, 0])
  ball(puff, 0.58, '#ffb531')
  ball(puff, 0.42, '#fff0cf', [0, -0.16, 0.24])
  const up = new THREE.Vector3(0, 1, 0)
  for (let i = 0; i < 44; i++) {
    const y = 1 - (i / 43) * 2
    const r = Math.sqrt(1 - y * y)
    const d = new THREE.Vector3(cos(i * 2.4) * r, y, sin(i * 2.4) * r)
    if (d.z > 0.55) continue
    cyl(puff, 0.005, 0.05, 0.22, '#f08a1c', d.clone().multiplyScalar(0.64).toArray(), undefined, 8).quaternion.setFromUnitVectors(up, d)
  }
  eyes(puff, 0.17, 0.22, [0, 0.16, 0.5], 0.3)
  ball(puff, 0.09, '#7a1237', [0, -0.14, 0.62], [1, 1, 0.5])
  const bubbles = Array.from({ length: 9 }, (_, i) => [ball(g, 0.07 + (i % 3) * 0.05, mat('#dffbff', { transparent: true, opacity: 0.5, roughness: 0.05 }), [0, 0, 0]), i])
  let turn = 0
  let last = 0
  return (t, k) => {
    const dt = min(0.05, max(0, t - last))
    last = t
    turn += dt * (0.55 + k * 9)
    spin.rotation.z = turn
    look.rotation.z = -turn - a - PI / 2
    puff.scale.setScalar(1 + arc(1 - k) * 0.45 + sin(t * 2) * 0.02)
    puff.rotation.z = sin(t * 1.4) * 0.12
    bubbles.forEach(([b, i]) => {
      const q = (t * (0.16 + (i % 4) * 0.03) + i * 0.37) % 1
      b.position.set(sin(i * 2.3) * 2.1 + sin(t * 2 + i) * 0.08, q * 4, cos(i * 1.7) * 0.9)
    })
  }
}

function moletrain(g) {
  const all = group(g, [0.15, 0, 0], [0, -0.42, 0])
  const eng = group(all, [0.35, 0, 0])
  const purple = '#7a45e6'
  const gold = mat('#ffb41f', { metalness: 0.2, roughness: 0.25 })
  box(eng, 1.75, 1.75, 1.6, purple, [0, 1.3, 0], undefined, 0.5)
  add(eng, new THREE.SphereGeometry(0.98, 40, 20, 0, PI * 2, 0, PI / 2), gold, [0, 1.98, 0], [1, 0.8, 0.94])
  cyl(eng, 1.1, 1.1, 0.12, gold, [0, 1.98, 0]).scale.z = 0.94
  box(eng, 1.5, 0.16, 0.3, '#ff8f1f', [0, 2.5, 0], [0, 0, 0], 0.08)
  cyl(eng, 0.26, 0.26, 0.2, '#5b6072', [0.12, 2.42, 0.72], [PI / 2 - 0.4, 0, 0])
  ball(eng, 0.21, mat('#fffbe0', { emissive: '#fff3a8', emissiveIntensity: 1 }), [0.12, 2.46, 0.82], [1, 1, 0.6])
  eyes(eng, 0.33, 0.37, [0.1, 1.5, 0.78], 0.08)
  mouth(eng, 0.3, [0.14, 0.92, 0.79])
  box(eng, 0.14, 0.14, 0.06, '#ffffff', [0.14, 1.04, 0.9], undefined, 0.03)
  blush(eng, 0.16, [-0.6, 1.02, 0.76])
  cyl(eng, 0.78, 0.78, 0.26, gold, [0.98, 1.25, 0], [0, 0, PI / 2])
  const drill = group(eng, [1.1, 1.25, 0])
  add(drill, new THREE.ConeGeometry(0.7, 1.75, 44, 1), new THREE.MeshPhysicalMaterial({ map: stripes('#ffd65c', '#8b93b8', 6), roughness: 0.25, metalness: 0.25, clearcoat: 1 }), [0.87, 0, 0], 1, [0, 0, -PI / 2])
  const wheels = []
  const wheel = (p, x, z, r) => {
    const w = group(p, [x, r, z])
    cyl(w, r, r, 0.2, '#3a2a5f', [0, 0, 0], [PI / 2, 0, 0])
    cyl(w, r * 0.5, r * 0.5, 0.24, '#ffc21a', [0, 0, 0], [PI / 2, 0, 0])
    box(w, r * 1.5, 0.07, 0.26, '#3a2a5f', [0, 0, 0], undefined, 0.02)
    wheels.push(w)
  }
  ;[-0.5, 0.5].forEach((x) => [-0.72, 0.72].forEach((z) => wheel(eng, x, z, 0.36)))
  const cart = group(all, [-1.75, 0, 0])
  box(cart, 1.25, 0.72, 1.15, '#e07a2e', [0, 0.78, 0], undefined, 0.12)
  box(cart, 1.4, 0.16, 1.3, '#b5561f', [0, 1.12, 0], undefined, 0.06)
  ;[-0.35, 0.35].forEach((x) => [-0.55, 0.55].forEach((z) => wheel(cart, x, z, 0.26)))
  box(all, 0.5, 0.12, 0.16, '#3a2a5f', [-0.85, 0.5, 0])
  const gems = [['#ff4f8b', -0.35, 0.25], ['#35d0ff', 0.1, 0.3], ['#4be08a', 0.4, -0.05], ['#ffd23d', -0.1, -0.2], ['#a36bff', -0.42, -0.2], ['#ff6b4a', 0.3, -0.35]].map(([c, x, z], i) => [gem(cart, 0.3, c, [x, 1.36 + (i % 2) * 0.16, z], [i, i * 2, i]), 1.36 + (i % 2) * 0.16])
  let turn = 0
  let last = 0
  return (t, k) => {
    const dt = min(0.05, max(0, t - last))
    last = t
    turn += dt * (2.2 + k * 26)
    drill.rotation.x = -turn
    wheels.forEach((w) => (w.rotation.z = -turn * 0.6))
    eng.position.x = 0.35 + arc(1 - k) * 0.35
    eng.position.y = Math.abs(sin(t * 5)) * 0.035 + (k > 0 ? Math.abs(sin(t * 40)) * 0.05 * k : 0)
    eng.rotation.z = sin(t * 2.5) * 0.018
    gems.forEach(([m, y], i) => {
      m.position.y = y + (k > 0 ? Math.abs(sin((1 - k) * PI * 3 + i)) * 0.45 * k : 0)
    })
  }
}

function flingstorm(g) {
  const s = group(g, [0, 0.2, 0])
  const c = ['#7ff0cf', '#55e0ba', '#7ff0cf', '#55e0ba', '#8ff5d8']
  const discs = [[0.36, 0.2, 0.22], [0.58, 0.62, 0.27], [0.84, 1.14, 0.33], [1.08, 1.72, 0.36], [1.3, 2.3, 0.34]].map(([r, y, h], i) => {
    const d = group(s, [0, y, 0])
    ball(d, r, c[i], [0, 0, 0], [1, h / r + 0.12, 1])
    ring(d, r * 0.96, 0.07, '#ffffff', [0, 0.1, 0], [PI / 2 + 0.08, 0, 0], PI * 1.3)
    return d
  })
  ring(s, 0.98, 0.17, '#43cfa9', [0, 2.55, 0], [PI / 2, 0, 0])
  ball(s, 0.94, '#2fae8d', [0, 2.52, 0], [1, 0.1, 1])
  const face = group(s, [0, 1.62, 0])
  eyes(face, 0.25, 0.37, [0, 0.1, 1.02], 0.28)
  mouth(face, 0.2, [0, -0.28, 1.0], [0.2, 0, 0])
  blush(face, 0.13, [-0.66, -0.2, 0.82])
  blush(face, 0.13, [0.66, -0.2, 0.82])
  tube(s, [[0, 2.5, 0], [0.05, 2.95, 0], [0.22, 3.2, 0]], 0.06, '#2f9e44', false, 16)
  ball(s, 0.26, '#6bdc4f', [0.46, 3.28, 0], [1.2, 0.35, 0.65], [0, 0, 0.35])
  const things = [
    (p) => {
      for (let i = 0; i < 8; i++) ball(p, 0.3, '#ff8a1f', [cos((i / 8) * PI * 2) * 0.17, 0, sin((i / 8) * PI * 2) * 0.17], [0.75, 1, 0.75])
      cyl(p, 0.04, 0.07, 0.2, '#2f9e44', [0, 0.34, 0])
    },
    (p) => {
      add(p, new THREE.SphereGeometry(0.4, 32, 24), new THREE.MeshPhysicalMaterial({ map: stripes('#37b24d', '#1b7a36', 5), roughness: 0.3, clearcoat: 0.8 }))
    },
    (p) => {
      ball(p, 0.32, '#f0334b', [0, 0, 0], [1, 0.92, 1])
      cyl(p, 0.025, 0.03, 0.2, '#6b4423', [0, 0.36, 0])
      ball(p, 0.11, '#6bdc4f', [0.12, 0.42, 0], [1.2, 0.4, 0.7])
    },
    (p) => {
      const sh = new THREE.Shape()
      for (let i = 0; i < 10; i++) sh[i ? 'lineTo' : 'moveTo'](cos((i / 10) * PI * 2 + PI / 2) * (i % 2 ? 0.2 : 0.42), sin((i / 10) * PI * 2 + PI / 2) * (i % 2 ? 0.2 : 0.42))
      add(p, new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.07, bevelSegments: 4 }), '#ffd23d', [0, 0, -0.05])
      eyes(p, 0.07, 0.1, [0, 0.03, 0.13])
    },
    (p) => gem(p, 0.34, '#a36bff', [0, 0, 0]),
  ].map((make, i) => {
    const o = group(g)
    make(o)
    return [o, i]
  })
  let turn = 0
  let last = 0
  return (t, k) => {
    const dt = min(0.05, max(0, t - last))
    last = t
    turn += dt * (1 + k * 7)
    discs.forEach((d, i) => {
      d.rotation.y = -turn * (2.4 - i * 0.25)
      d.position.x = sin(t * 2.4 + i * 0.7) * 0.07 * (5 - i) * 0.4
    })
    face.rotation.z = sin(t * 2) * 0.05
    const far = 2.05 + arc(1 - k) * 1.15
    things.forEach(([o, i]) => {
      const a = turn + (i / 5) * PI * 2
      o.position.set(cos(a) * far, 1.6 + sin(a * 2 + i) * 0.35, sin(a) * far * 0.85)
      o.rotation.set(t * 0.7 + i, t + i, 0)
    })
  }
}

function colorsort(g) {
  const glass = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.26, roughness: 0.04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })
  const R = 0.56
  const sets = [['#7a45e6', '#ffd23d'], ['#f0334b', '#12b88f'], ['#22b8ee', '#ff8a1f']]
  const tubes = sets.map((cols, i) => {
    const t = group(g, [(i - 1) * 1.42, 0.1, i === 1 ? 0.25 : 0])
    const prof = []
    for (let j = 0; j <= 12; j++) prof.push(new THREE.Vector2(sin((j / 12) * PI * 0.5) * R, R - cos((j / 12) * PI * 0.5) * R))
    prof.push(new THREE.Vector2(R, 3.0))
    const outer = add(t, new THREE.LatheGeometry(prof, 48), glass)
    outer.castShadow = false
    outer.renderOrder = 3
    ring(t, R + 0.03, 0.08, '#ffffff', [0, 3.0, 0], [PI / 2, 0, 0])
    const r = R - 0.07
    ball(t, r, cols[0], [0, r + 0.07, 0], [1, 1, 1])
    cyl(t, r, r, 0.75, cols[0], [0, r + 0.44, 0])
    cyl(t, r, r, 1.1, cols[1], [0, r + 1.36, 0])
    return [t]
  })
  const top = crown(g, 0.42, [0, 3.62, 0.25])
  return (t, k) => {
    tubes.forEach(([o], i) => {
      const d = min(1, max(0, (1 - k) * 1.7 - i * 0.22))
      o.position.y = 0.1 + (k > 0 ? arc(d) * 0.65 : 0)
      o.rotation.z = sin(t * 1.3 + i) * 0.025 + (k > 0 ? sin(d * PI * 2) * 0.22 : 0)
    })
    top.position.y = 3.68 + sin(t * 2) * 0.05 + arc(1 - k) * 0.8
  }
}

function starlift(g) {
  const cols = ['#2b59ff', '#ff4fa3', '#ff8a1f', '#12b88f', '#ffb92e']
  const H = 0.46
  const blocks = cols.map((c, i) => box(g, 2.3 - i * 0.12, H - 0.03, 1.7 - i * 0.08, c, [sin(i * 2.1) * 0.08, H * (i + 0.5), 0], undefined, 0.06))
  const next = box(g, 1.15, H - 0.03, 1.2, '#22b8ee', [1.35, H * 5.5, 0], undefined, 0.06)
  const a = group(g, [0, H * 5, 0])
  box(a, 0.72, 0.62, 0.5, '#ffffff', [0, 0.38, 0], undefined, 0.2)
  box(a, 0.3, 0.18, 0.08, '#1f9dff', [0, 0.42, 0.26], undefined, 0.04)
  ;[-1, 1].forEach((x) => ball(a, 0.17, '#ffffff', [x * 0.22, 0.13, 0.36], [1, 0.9, 1.5]))
  ball(a, 0.56, '#ffffff', [0, 1.12, 0])
  ball(a, 0.44, '#2a1a5e', [0, 1.12, 0.2], [1, 0.82, 0.9])
  eyes(a, 0.12, 0.17, [0, 1.14, 0.56], 0.05)
  const arms = [-1, 1].map((x) => {
    const m = group(a, [x * 0.38, 0.55, 0])
    ball(m, 0.15, '#ffffff', [x * 0.14, x > 0 ? 0.2 : -0.1, 0.06], [1, 1.6, 1])
    return m
  })
  return (t, k) => {
    const hop = arc(1 - k)
    a.position.y = H * 5 + hop * 1.1
    a.rotation.z = sin(t * 2) * 0.04
    arms[1].rotation.z = sin(t * 6) * 0.25 + hop * 0.8
    next.position.x = 1.35 + sin(t * 1.6) * 0.28
    blocks.forEach((b, i) => (b.position.x = sin(i * 2.1) * 0.08 + sin((1 - k) * PI * 4 + i) * k * 0.12))
  }
}

// The hungry snowball with its lunch stuck to it. A tap makes it jump and bite.
function avalunch(g) {
  cyl(g, 2.3, 2.45, 0.2, '#e8f6ff', [0, 0.1, 0], undefined, 64)
  const b = group(g, [0, 1.62, 0])
  ball(b, 1.42, '#ffffff')
  eyes(b, 0.4, 0.45, [0, 0.38, 1.18], 0.26)
  brow(b, 0.62, [-0.5, 0.95, 1.16], -0.22)
  brow(b, 0.62, [0.5, 0.95, 1.16], 0.22)
  const jaw = group(b, [0, -0.45, 1.3], [0.28, 0, 0])
  mouth(jaw, 0.42, [0, 0, 0])
  box(jaw, 0.34, 0.13, 0.08, '#ffffff', [0, 0.25, 0.1], undefined, 0.03)
  blush(b, 0.19, [-0.92, -0.18, 1.02])
  blush(b, 0.19, [0.92, -0.18, 1.02])
  const man = group(b, [0.1, 1.38, 0], [0, 0, -0.08])
  ball(man, 0.4, '#ffffff', [0, 0.22, 0])
  ball(man, 0.28, '#ffffff', [0, 0.75, 0])
  ring(man, 0.24, 0.07, '#f0334b', [0, 0.54, 0], [PI / 2, 0, 0])
  ;[-0.1, 0.1].forEach((x) => ball(man, 0.04, '#1a1636', [x, 0.82, 0.26]))
  add(man, new THREE.ConeGeometry(0.06, 0.28, 12), '#ff8a1f', [0, 0.74, 0.38], 1, [PI / 2, 0, 0])
  cyl(man, 0.3, 0.3, 0.05, '#5a2fb0', [0, 0.98, 0])
  cyl(man, 0.19, 0.19, 0.3, '#5a2fb0', [0, 1.13, 0])
  const carrot = group(b, [-0.95, 1.1, 0.2], [0, 0, 0.65])
  add(carrot, new THREE.ConeGeometry(0.2, 0.8, 20), '#ff8a1f', [0, 0.1, 0], 1, [PI, 0, 0])
  ;[-0.25, 0, 0.25].forEach((a) => add(carrot, new THREE.ConeGeometry(0.06, 0.4, 10), '#2f9e44', [a * 0.5, 0.65, 0], 1, [0, 0, -a]))
  const gift = group(b, [1.12, 0.95, 0.15], [0.1, 0.3, -0.7])
  box(gift, 0.62, 0.56, 0.62, '#f0334b')
  box(gift, 0.14, 0.59, 0.65, '#ffcf33', undefined, undefined, 0.02)
  ;[-0.12, 0.12].forEach((x) => ring(gift, 0.11, 0.04, '#ffcf33', [x, 0.36, 0]))
  const bird = group(b, [-1.42, 0.12, 0.35], [0, -0.35, 0.7])
  ball(bird, 0.34, '#242a55', [0, 0, 0], [0.9, 1.15, 0.9])
  ball(bird, 0.25, '#ffffff', [0, -0.05, 0.16], [0.9, 1.1, 0.7])
  eyes(bird, 0.08, 0.11, [0, 0.2, 0.28], 0.2)
  add(bird, new THREE.ConeGeometry(0.07, 0.18, 10), '#ff8a1f', [0, 0.08, 0.38], 1, [PI / 2, 0, 0])
  const crumbs = Array.from({ length: 7 }, (_, i) => ball(g, 0.1 + (i % 3) * 0.04, '#ffffff'))
  return (t, k) => {
    const hop = arc((1 - k) * 1.3) * (k > 0 ? 1 : 0)
    b.position.y = 1.62 + Math.abs(sin(t * 2.2)) * 0.07 + hop * 0.75
    b.rotation.z = sin(t * 1.5) * 0.1
    b.rotation.x = sin(t * 2.2) * 0.04 - hop * 0.18
    jaw.scale.setScalar(1 + max(0, sin(t * 4.4)) * 0.12 + hop * 0.5)
    crumbs.forEach((c, i) => {
      const q = (t * 0.45 + i / 7) % 1
      c.position.set(cos(i * 2.4) * (1.4 + q * 0.9), 0.3 + arc(q) * (0.5 + hop), sin(i * 2.4) * (1.2 + q * 0.7))
      c.scale.setScalar((0.1 + (i % 3) * 0.04) * (1 - q * 0.6))
    })
  }
}

// The base, a trooper with his flag, and an alien who wants it. A tap fires.
// Bonk the wrecking ball on his chain, swinging at a small tower. A tap: a big swing, and the top blocks jump.
function towertumble(stage) {
  const g = fit(stage, 0.8)
  cyl(g, 2.35, 1.9, 0.4, '#8a5a3c', [0, 0.2, 0], undefined, 48)
  cyl(g, 2.4, 2.4, 0.16, '#6cd06a', [0, 0.44, 0], undefined, 48)
  const blocks = [[1.0, 0, '#ffcf33'], [1.75, 0, '#f0334b'], [1.0, 1, '#35a8ff'], [1.75, 1, '#ffffff'], [1.38, 2, '#ff8fc4'], [1.38, 3, '#9be15d']].map(([x, y, c], i) => {
    const b = group(g, [x, 0.9 + y * 0.74, 0])
    box(b, 0.72, 0.72, 0.72, c, undefined, undefined, 0.1)
    if (i !== 1 && i !== 3) eyes(b, 0.1, 0.14, [0, 0.06, 0.37])
    return b
  })
  const heli = group(g, [-0.7, 4.1, 0])
  ball(heli, 0.42, '#ffcf33', [0, 0, 0], [1.25, 0.9, 0.9])
  ball(heli, 0.3, '#bfefff', [0.28, 0.06, 0.08], [1, 0.9, 1])
  box(heli, 0.8, 0.14, 0.14, '#ffcf33', [-0.75, 0.08, 0], undefined, 0.05)
  box(heli, 0.1, 0.4, 0.08, '#f0334b', [-1.12, 0.2, 0], undefined, 0.03)
  cyl(heli, 0.04, 0.04, 0.24, '#3a2a5f', [0, 0.45, 0])
  const rotor = group(heli, [0, 0.58, 0])
  box(rotor, 2.1, 0.05, 0.16, '#ffffff', undefined, undefined, 0.02)
  box(rotor, 0.16, 0.05, 2.1, '#ffffff', undefined, undefined, 0.02)
  const swing = group(heli, [0, -0.3, 0])
  for (let i = 0; i < 5; i++) ring(swing, 0.1, 0.035, '#8d93b5', [0, -0.12 - i * 0.17, 0], [0, i % 2 ? PI / 2 : 0, 0])
  const bonk = group(swing, [0, -1.75, 0])
  ball(bonk, 0.82, '#4a5080')
  eyes(bonk, 0.23, 0.27, [0.1, 0.16, 0.68], 0.25)
  brow(bonk, 0.42, [-0.18, 0.5, 0.72], -0.38)
  brow(bonk, 0.42, [0.4, 0.5, 0.68], 0.38)
  mouth(bonk, 0.24, [0.12, -0.32, 0.72])
  return (t, k) => {
    rotor.rotation.y = t * 16
    heli.position.y = 4.1 + sin(t * 1.7) * 0.07
    swing.rotation.z = sin(t * 1.7) * 0.16 + (k > 0 ? sin((1 - k) * PI * 2) * 0.62 * k : 0)
    blocks.forEach((b, i) => {
      const up = i > 1 ? arc((1 - k) * 1.6 - 0.2) * (k > 0 ? 1 : 0) : 0
      b.position.y = 0.9 + [0, 0, 1, 1, 2, 3][i] * 0.74 + up * (i - 1) * 0.16
      b.rotation.z = up * (i % 2 ? 0.35 : -0.3) + sin(t * 2 + i) * 0.015
    })
  }
}

// Hopper the frog with food on his tongue. A tap shoots the tongue out and pulls lunch in.
function stickytongue(g) {
  cyl(g, 2.4, 2.4, 0.22, '#ffffff', [0, 0.11, 0], undefined, 64)
  cyl(g, 2.1, 2.1, 0.06, '#ff7c8f', [0, 0.24, 0], undefined, 64)
  const green = '#4cc94f', f = group(g, [-0.35, 0.28, -0.35])
  ball(f, 1.15, green, [0, 0.95, 0], [1.15, 0.9, 1])
  ball(f, 0.85, '#d6f7a8', [0, 0.78, 0.45], [1.05, 0.85, 0.8])
  const head = group(f, [0, 1.95, 0.15])
  ball(head, 1.0, green, [0, 0, 0], [1.3, 0.8, 1])
  ;[-0.62, 0.62].forEach((x) => ball(head, 0.44, green, [x, 0.66, 0.1]))
  eyes(head, 0.33, 0.62, [0, 0.72, 0.38], 0.12)
  blush(head, 0.19, [-0.95, -0.05, 0.72])
  blush(head, 0.19, [0.95, -0.05, 0.72])
  const jaw = mouth(head, 0.5, [0, -0.2, 0.86])
  ;[-1, 1].forEach((s) => {
    ball(f, 0.5, green, [s * 1.15, 0.4, -0.1], [0.8, 0.9, 1.2])
    ;[-0.2, 0, 0.2].forEach((x) => ball(f, 0.17, green, [s * 1.0 + x, 0.1, 0.95], [1, 0.6, 1.3]))
  })
  const tongue = group(g, [-0.35, 2.0, 0.65], [0.55, 0.5, 0])
  const pink = add(tongue, new THREE.CylinderGeometry(0.15, 0.17, 1, 24), '#ff6f9c', [0, 0, 0.5], 1, [PI / 2, 0, 0])
  const tip = group(tongue, [0, 0, 1])
  ball(tip, 0.27, '#ff6f9c')
  const berry = group(tip, [-0.28, 0.22, 0.12])
  ball(berry, 0.25, '#f0334b', undefined, [1, 1.15, 1])
  add(berry, new THREE.ConeGeometry(0.15, 0.14, 8), '#2f9e44', [0, 0.28, 0])
  const sushi = group(tip, [0.3, 0.18, 0.1], [0, 0.4, -0.3])
  box(sushi, 0.5, 0.24, 0.3, '#ffffff', undefined, undefined, 0.1)
  box(sushi, 0.54, 0.12, 0.32, '#ff8a4a', [0, 0.17, 0], undefined, 0.05)
  const donut = group(tip, [0.02, -0.28, 0.2])
  ring(donut, 0.2, 0.11, '#e0a35a', [0, 0, 0])
  ring(donut, 0.2, 0.09, '#ff8fc4', [0, 0, 0.05])
  return (t, k) => {
    const out = k > 0 ? arc((1 - k) * 1.15) : 0, len = 1.15 + sin(t * 2.1) * 0.08 + out * 0.85
    pink.scale.set(1 - out * 0.2, len, 1 - out * 0.2)
    pink.position.z = len / 2
    tip.position.z = len
    tip.rotation.z = sin(t * 2.4) * 0.14
    tongue.rotation.y = 0.5 + sin(t * 1.1) * 0.12
    f.scale.set(1 + sin(t * 2.2) * 0.012 - out * 0.04, 1 - sin(t * 2.2) * 0.012 + out * 0.06, 1)
    jaw.scale.setScalar(1 + out * 0.2)
  }
}

// The tow truck with its big magnet full of scrap. A tap throws the scrap up, and the magnet catches it again.
function magnetmayhem(stage) {
  const g = fit(stage, 0.78)
  cyl(g, 2.45, 2.45, 0.2, '#4a4f78', [0, 0.1, 0], undefined, 64)
  ring(g, 1.85, 0.05, '#ffffff', [0, 0.21, 0], [PI / 2, 0, 0])
  const car = group(g, [-0.15, 0.2, 0], [0, -0.45, 0])
  const wheels = [[-0.95, 0.75], [0.95, 0.75], [-0.95, -0.75], [0.95, -0.75]].map(([x, z]) => {
    const w = group(car, [x, 0.42, z])
    cyl(w, 0.42, 0.42, 0.3, '#242a55', undefined, [PI / 2, 0, 0])
    cyl(w, 0.19, 0.19, 0.33, '#ffcf33', undefined, [PI / 2, 0, 0], 6)
    return w
  })
  const body = group(car, [0, 0.72, 0])
  box(body, 2.9, 0.5, 1.25, '#f0334b', undefined, undefined, 0.18)
  box(body, 1.15, 1.0, 1.2, '#f0334b', [0.55, 0.6, 0], undefined, 0.22)
  box(body, 0.14, 0.52, 0.98, '#bfefff', [1.08, 0.72, 0], undefined, 0.05)
  eyes(body, 0.2, 0.25, [0.55, 0.72, 0.6])
  smile(body, 0.18, [0.55, 0.42, 0.63])
  ;[-0.38, 0.38].forEach((z) => ball(body, 0.14, '#fff3b0', [1.43, 0.05, z], [0.6, 1, 1]))
  const lamp = ball(body, 0.15, mat('#ffb02e', { emissive: '#ff8a1f', emissiveIntensity: 0.8 }), [0.55, 1.2, 0])
  const arm = group(body, [-0.85, 0.2, 0], [0, 0, 0.3])
  box(arm, 0.24, 1.9, 0.24, '#ffcf33', [0, 0.9, 0], undefined, 0.07)
  const mag = group(arm, [0, 2.15, 0], [0, 0, -0.3])
  ring(mag, 0.52, 0.2, '#2f6bff', [0, 0.1, 0], [0, 0, PI], PI)
  ;[-0.52, 0.52].forEach((x) => {
    cyl(mag, 0.2, 0.2, 0.34, '#2f6bff', [x, 0.26, 0])
    cyl(mag, 0.205, 0.205, 0.26, '#ffffff', [x, 0.55, 0])
  })
  const scrap = [[-0.55, 0.9], [0.1, 1.0], [0.6, 0.92], [0.02, 1.42]].map(([x, y]) => group(mag, [x, y, 0]))
  cyl(scrap[0], 0.2, 0.2, 0.46, '#35c96b', undefined, [0.2, 0, 0.5])
  box(scrap[1], 0.62, 0.3, 0.4, '#ffb02e', undefined, undefined, 0.1)
  box(scrap[1], 0.34, 0.26, 0.36, '#bfefff', [0, 0.22, 0], undefined, 0.08)
  cyl(scrap[2], 0.24, 0.24, 0.16, '#c9cbe0', undefined, [1.2, 0, 0.3], 6)
  box(scrap[3], 0.46, 0.46, 0.42, '#8b5cf6', undefined, [0, 0.3, 0.2], 0.08)
  const rest = scrap.map((s) => s.position.y)
  return (t, k) => {
    body.position.y = 0.72 + Math.abs(sin(t * 5)) * 0.025
    wheels.forEach((w) => (w.rotation.z = -t * 1.5))
    lamp.scale.setScalar(0.15 * (1 + max(0, sin(t * 5)) * 0.3))
    arm.rotation.z = 0.3 + sin(t * 1.4) * 0.08
    mag.rotation.z = -0.3 - sin(t * 1.4) * 0.05
    scrap.forEach((s, i) => {
      const up = k > 0 ? arc((1 - k) * 1.25 - i * 0.06) : 0
      s.position.y = rest[i] + sin(t * 3 + i * 1.7) * 0.03 + up * (0.55 + i * 0.12)
      s.rotation.z = sin(t * 1.3 + i) * 0.1 + up * (i % 2 ? 2 : -2)
    })
  }
}

// A doll house that tilts, with Pip the hamster rolling in his glass ball. A tap tips it far over.
function tiltyhouse(stage) {
  const g = fit(stage, 0.82)
  cyl(g, 2.3, 2.3, 0.2, '#7ad06a', [0, 0.1, 0], undefined, 64)
  ;[-0.45, 0.45].forEach((x) => box(g, 0.24, 1.0, 0.3, '#a5632f', [x, 0.55, -0.1], [0, 0, x * 0.7], 0.06))
  const h = group(g, [0, 2.2, 0])
  box(h, 3.2, 2.5, 0.14, '#fff0d6', [0, 0, -0.55], undefined, 0.05)
  box(h, 1.5, 1.14, 0.04, '#9fe0ff', [-0.78, 0.6, -0.46], undefined, 0.02)
  box(h, 1.5, 1.14, 0.04, '#ffc4dc', [0.78, 0.6, -0.46], undefined, 0.02)
  box(h, 3.06, 1.14, 0.04, '#ffe27a', [0, -0.62, -0.46], undefined, 0.02)
  const wall = '#f0533f'
  ;[-1.26, 1.26].forEach((y) => box(h, 3.4, 0.17, 1.1, wall, [0, y, 0], undefined, 0.06))
  ;[-1.64, 1.64].forEach((x) => box(h, 0.17, 2.65, 1.1, wall, [x, 0, 0], undefined, 0.06))
  box(h, 1.9, 0.12, 1.0, wall, [-0.65, 0, 0], undefined, 0.04)
  ;[-1, 1].forEach((s) => box(h, 2.15, 0.2, 1.3, '#2f6bff', [s * 0.9, 1.86, 0], [0, 0, -s * 0.58], 0.07))
  box(h, 0.14, 0.8, 0.9, mat('#5dff8a', { emissive: '#2ee06a', emissiveIntensity: 0.5 }), [1.66, -0.72, 0.16], undefined, 0.05)
  const gable = new THREE.Shape([[-1.6, 1.3], [1.6, 1.3], [0, 2.36]].map((q) => new THREE.Vector2(...q)))
  add(h, new THREE.ExtrudeGeometry(gable, { depth: 0.12, bevelEnabled: false }), '#fff0d6', [0, 0, -0.5])
  cyl(h, 0.24, 0.24, 0.06, '#9fe0ff', [0, 1.7, -0.36], [PI / 2, 0, 0])
  const sofa = group(h, [-0.95, 0.3, 0])
  box(sofa, 0.8, 0.26, 0.5, '#8b5cf6', undefined, undefined, 0.1)
  box(sofa, 0.8, 0.46, 0.18, '#8b5cf6', [0, 0.2, -0.2], undefined, 0.08)
  const cheese = group(h, [1.0, 0.62, 0.05])
  cyl(cheese, 0.28, 0.28, 0.24, '#ffcf33', undefined, [PI / 2, 0.3, 0], 3)
  const pip = group(h, [0, -0.68, 0.12])
  ball(pip, 0.38, '#f2a65a', [0, -0.04, 0])
  ball(pip, 0.24, '#fff3dc', [0, -0.12, 0.2], [1, 0.85, 0.8])
  ;[-0.24, 0.24].forEach((x) => ball(pip, 0.13, '#f2a65a', [x, 0.27, 0]))
  eyes(pip, 0.1, 0.14, [0, 0.08, 0.3])
  ball(pip, 0.045, '#ff5c8a', [0, -0.03, 0.4])
  ball(pip, 0.5, mat('#dff6ff', { transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false }))
  return (t, k) => {
    const a = sin(t * 1.1) * 0.13 + (k > 0 ? sin((1 - k) * PI * 2) * 0.5 : 0)
    h.rotation.z = a
    pip.position.x = max(-1.05, min(1.05, -a * 4.2))
    pip.rotation.z = pip.position.x * -0.35
    sofa.position.x = max(-1.15, min(-0.2, -0.75 - a * 1.5))
    cheese.rotation.y = t * 1.2
  }
}

function colony(g) {
  const sand = '#ff9f4a'
  box(g, 4.6, 0.5, 2.5, '#a5532a', [0, 0.25, 0], undefined, 0.2)
  box(g, 4.7, 0.16, 2.6, sand, [0, 0.52, 0], undefined, 0.08)
  box(g, 2.0, 0.9, 1.6, '#a5532a', [1.3, 0.95, -0.4], undefined, 0.2)
  box(g, 2.1, 0.16, 1.7, sand, [1.3, 1.44, -0.4], undefined, 0.08)
  const base = group(g, [-1.35, 0.6, -0.45])
  cyl(base, 0.82, 0.92, 0.75, '#e9e6f5', [0, 0.37, 0])
  ring(base, 0.84, 0.1, '#ff8a1f', [0, 0.78, 0], [PI / 2, 0, 0])
  add(base, new THREE.SphereGeometry(0.82, 36, 18, 0, PI * 2, 0, PI / 2), '#1fb3c8', [0, 0.78, 0])
  box(base, 0.42, 0.55, 0.1, '#3a2a5f', [0.1, 0.28, 0.86], undefined, 0.04)
  cyl(base, 0.03, 0.03, 0.7, '#c9cbe0', [0, 1.9, 0])
  const lamp = ball(base, 0.11, mat('#ff4058', { emissive: '#ff2040', emissiveIntensity: 0.7 }), [0, 2.28, 0])
  const man = group(g, [-0.35, 0.6, 0.62], [0, 0.55, 0])
  ;[-0.16, 0.16].forEach((x) => box(man, 0.24, 0.42, 0.34, '#3a2a5f', [x, 0.2, 0], undefined, 0.09))
  box(man, 0.72, 0.68, 0.5, '#ff8a1f', [0, 0.72, 0], undefined, 0.18)
  ball(man, 0.48, '#ffffff', [0, 1.38, 0])
  ball(man, 0.35, mat('#35d0ff', { roughness: 0.08 }), [0, 1.36, 0.22], [1.05, 0.72, 0.85])
  const gun = group(man, [0.28, 0.76, 0.38], [0, 0.55, 0])
  box(gun, 0.2, 0.24, 0.95, '#ffcf33', [0, 0, 0.1], undefined, 0.07)
  cyl(gun, 0.08, 0.08, 0.35, '#3a2a5f', [0, 0, 0.7], [PI / 2, 0, 0])
  const flag = group(g, [0.42, 0.6, -0.1])
  cyl(flag, 0.05, 0.05, 2.5, '#ffffff', [0, 1.25, 0])
  const cloth = group(flag, [0, 2.1, 0])
  box(cloth, 0.95, 0.62, 0.07, '#ffcf33', [0.5, 0, 0], undefined, 0.03)
  ;[-0.1, 0.14].forEach((y) => [-1, 1].forEach((s) => box(cloth, 0.3, 0.09, 0.1, '#ffffff', [0.5 + s * 0.1, y, 0], [0, 0, -s * 0.7], 0.03)))
  const bug = group(g, [1.55, 2.25, -0.2], [0, -0.35, 0])
  ball(bug, 0.72, '#35c96b')
  ball(bug, 0.5, '#8ff0a4', [0, -0.16, 0.34], [1, 0.8, 0.7])
  eyes(bug, 0.24, 0.27, [0, 0.24, 0.56], 0.25)
  brow(bug, 0.34, [-0.28, 0.58, 0.58], -0.35)
  brow(bug, 0.34, [0.28, 0.58, 0.58], 0.35)
  mouth(bug, 0.2, [0, -0.2, 0.7])
  ;[-1, 0, 1].forEach((s) => add(bug, new THREE.ConeGeometry(0.15, 0.5, 14), '#fff0cf', [s * 0.42, 0.82 - Math.abs(s) * 0.16, 0], 1, [0, 0, -s * 0.5]))
  ;[-0.34, 0.34].forEach((x) => ball(bug, 0.22, '#249a50', [x, -0.62, 0.15], [1, 0.7, 1.3]))
  const shots = [0, 1, 2].map(() => ball(g, 0.13, mat('#9ff4ff', { emissive: '#35d0ff', emissiveIntensity: 1 })))
  return (t, k) => {
    lamp.scale.setScalar(0.11 * (1 + max(0, sin(t * 4)) * 0.4))
    man.position.y = 0.6 + Math.abs(sin(t * 2.4)) * 0.04
    gun.position.z = 0.38 - (k > 0 ? Math.abs(sin((1 - k) * PI * 3)) * 0.14 : 0)
    cloth.rotation.y = sin(t * 2.6) * 0.22
    bug.position.y = 2.25 + Math.abs(sin(t * 2.9)) * 0.14 + arc((1 - k) * 1.5 - 0.3) * (k > 0 ? 0.5 : 0)
    bug.rotation.z = sin(t * 1.9) * 0.07 + (k > 0 ? sin((1 - k) * PI * 8) * 0.16 * k : 0)
    shots.forEach((s, i) => {
      const q = (1 - k) * 2.4 - i * 0.35
      s.visible = k > 0 && q > 0 && q < 1
      s.position.set(0.15 + q * 1.2, 1.45 + q * 0.75, 1.1 - q * 0.7)
    })
  }
}

export const BUILD = {
  sigmakraft: mascot,
  'puffo-dash': puffo,
  zoovator,
  raybloom,
  shellfort,
  'tippy-boat': tippy,
  eeloop,
  moletrain,
  flingstorm,
  avalunch,
  'colony-ridge': colony,
  'tower-tumble': towertumble,
  'sticky-tongue': stickytongue,
  'magnet-mayhem': magnetmayhem,
  'tilty-house': tiltyhouse,
  'color-sort': colorsort,
  'star-lift': starlift,
}
