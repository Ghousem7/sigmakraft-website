// Everything in the world that is not a game toy: the car, the stops after the
// games, roadside things and the big standing letters.
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { THREE, add, ball, box, crown, cyl, eyes, gem, group, mat, ring, smile, tube } from './kit.js'
import { BUILD } from './toys.js'

const { sin, cos, PI, min, max } = Math
const arc = (k) => sin(min(1, max(0, k)) * PI)

// The car drives towards +x. Returns tick(time, speed, jump 0..1).
export function kart(g) {
  const body = group(g, [0, 0.42, 0])
  box(body, 2.1, 0.42, 1.15, '#f0334b', [0, 0.1, 0], undefined, 0.2)
  box(body, 0.75, 0.34, 0.95, '#f0334b', [0.72, 0.36, 0], undefined, 0.16)
  box(body, 0.22, 0.6, 1.0, '#ffcf33', [-0.82, 0.45, 0], undefined, 0.1)
  box(body, 0.3, 0.12, 1.3, '#ffffff', [1.08, 0.02, 0], undefined, 0.05)
  ;[-0.3, 0.3].forEach((z) => ball(body, 0.12, mat('#fffbe0', { emissive: '#fff3a8', emissiveIntensity: 0.8 }), [1.1, 0.36, z], [0.5, 1, 1]))
  ring(body, 0.2, 0.05, '#17143a', [0.36, 0.66, 0], [0, PI / 2 - 0.2, 0])
  const wheels = []
  ;[-0.65, 0.68].forEach((x) =>
    [-0.62, 0.62].forEach((z) => {
      const w = group(g, [x, 0.36, z])
      cyl(w, 0.36, 0.36, 0.28, '#2b2750', [0, 0, 0], [PI / 2, 0, 0])
      cyl(w, 0.19, 0.19, 0.31, '#ffffff', [0, 0, 0], [PI / 2, 0, 0])
      box(w, 0.5, 0.06, 0.32, '#2b2750', [0, 0, 0], undefined, 0.02)
      wheels.push(w)
    }),
  )
  const driver = group(body, [-0.22, 0.12, 0], [0, 0.45, 0])
  driver.scale.setScalar(0.36)
  const tick = BUILD.sigmakraft(driver)
  let turn = 0
  return (t, dt, speed, air) => {
    turn += (speed * dt) / 0.36
    wheels.forEach((w) => (w.rotation.z = -turn))
    const go = min(1, Math.abs(speed) / 8)
    body.position.y = 0.42 + Math.abs(sin(t * 14)) * 0.05 * go + sin(t * 5) * 0.012
    body.rotation.z = -max(-0.12, min(0.12, speed * 0.008)) + air * 0.12
    driver.rotation.x = sin(t * 3) * 0.04
    tick(t, 0)
  }
}

export function coinMesh() {
  const g = new THREE.Group()
  const gold = mat('#ffc21a', { metalness: 0.3, roughness: 0.25 })
  cyl(g, 0.36, 0.36, 0.12, gold, [0, 0, 0], [PI / 2, 0, 0])
  ring(g, 0.34, 0.06, mat('#ffe17a', { metalness: 0.3, roughness: 0.25 }), [0, 0, 0])
  box(g, 0.09, 0.32, 0.17, '#ffe17a', [0, 0, 0], undefined, 0.03)
  return g
}

/* ---------- Stops after the games ---------- */
function poster(p, file, pos, rot) {
  const g = group(p, pos, rot)
  box(g, 3.3, 2.0, 0.16, '#ffffff', [0, 2.2, 0], undefined, 0.07)
  const tex = new THREE.TextureLoader().load(file)
  tex.colorSpace = THREE.SRGBColorSpace
  const pic = add(g, new THREE.PlaneGeometry(3.04, 1.71), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), [0, 2.2, 0.1])
  pic.castShadow = false
  ;[-1.2, 1.2].forEach((x) => cyl(g, 0.09, 0.09, 1.3, '#17143a', [x, 0.6, 0]))
  return g
}

function soon(g) {
  const a = poster(g, '/games/block-bloom/card.jpg', [0, 0.2, 0.2], [0, 0.12, 0])
  return (t, k) => {
    a.rotation.z = sin(t * 1.3) * 0.015 + arc(1 - k) * 0.12
  }
}

// A laptop, a stack of building blocks and a phone: browser, Roblox, Android.
function devices(g) {
  const pic = (p, n, w, h, pos, rot) => {
    const t = new THREE.TextureLoader().load(`/games/${n}/card.jpg`)
    t.colorSpace = THREE.SRGBColorSpace
    const wide = (w / h) * (9 / 16) // show the middle of the picture when the screen is narrow
    if (wide < 1) { t.repeat.x = wide; t.offset.x = (1 - wide) / 2 }
    add(p, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), pos, 1, rot).castShadow = false
  }
  const lap = group(g, [-1.15, 0, 0.35], [0, 0.3, 0])
  box(lap, 2.3, 0.16, 1.4, '#ffffff', [0, 0.1, 0.3], undefined, 0.07)
  box(lap, 1.9, 0.04, 0.7, '#17143a', [0, 0.19, 0.2], undefined, 0.02)
  const lid = group(lap, [0, 0.18, -0.4], [-0.16, 0, 0])
  box(lid, 2.3, 1.45, 0.12, '#17143a', [0, 0.74, 0], undefined, 0.06)
  pic(lid, 'puffo-dash', 2.1, 1.18, [0, 0.76, 0.07])
  const blocks = group(g, [0.55, 0, -0.75])
  const cubes = ['#f0334b', '#ffcf33', '#1f9dff'].map((c, i) => {
    const b = group(blocks, [0, 0.55 + i * 1.08, 0], [0, i * 0.5 - 0.3, 0])
    box(b, 1.15, 1.02, 1.15, c, [0, 0, 0], undefined, 0.12)
    return b
  })
  eyes(cubes[2], 0.2, 0.26, [0, 0.12, 0.58], 0.25)
  smile(cubes[2], 0.17, [0, -0.2, 0.6])
  const phone = group(g, [1.65, 1.15, 0.65], [0, -0.3, -0.08])
  box(phone, 1.15, 2.1, 0.16, '#17143a', [0, 0, 0], undefined, 0.07)
  pic(phone, 'star-lift', 0.98, 1.8, [0, 0, 0.09])
  return (t, k) => {
    const hop = arc(1 - k)
    lid.rotation.x = -0.16 - sin(t * 1.4) * 0.04 + hop * 0.5
    cubes.forEach((b, i) => {
      b.position.y = 0.55 + i * 1.08 + hop * i * 0.35
      b.rotation.y = i * 0.5 - 0.3 + sin(t * 0.9 + i) * 0.12 + (k > 0 ? (1 - k) * PI * 2 * (i === 1 ? -1 : 1) : 0)
    })
    phone.position.y = 1.2 + sin(t * 1.8) * 0.08 + hop * 0.5
    phone.rotation.z = -0.08 + (k > 0 ? sin((1 - k) * PI * 10) * 0.1 * k : 0)
  }
}

function arcade(g) {
  const s = group(g, [0, 0, 0], [0, -0.25, 0])
  const blue = '#1f9dff'
  box(s, 2.3, 1.5, 1.7, blue, [0, 0.75, 0], undefined, 0.14)
  box(s, 2.3, 2.1, 1.1, blue, [0, 2.4, -0.3], undefined, 0.14)
  box(s, 2.5, 0.62, 1.5, '#ffcf33', [0, 3.6, -0.15], undefined, 0.16)
  ;[-1.18, 1.18].forEach((x) => box(s, 0.14, 3.5, 1.5, '#f0334b', [x, 1.8, -0.1], undefined, 0.07))
  box(s, 1.95, 1.35, 0.1, '#17143a', [0, 2.5, 0.27], [-0.12, 0, 0], 0.05)
  const pics = ['puffo-dash', 'eeloop', 'moletrain', 'shellfort'].map((n) => {
    const t = new THREE.TextureLoader().load(`/games/${n}/card.jpg`)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  })
  const screen = new THREE.MeshBasicMaterial({ map: pics[0], toneMapped: false })
  add(s, new THREE.PlaneGeometry(1.78, 1.0), screen, [0, 2.5, 0.34], 1, [-0.12, 0, 0]).castShadow = false
  const deck = group(s, [0, 1.62, 0.6], [0.35, 0, 0])
  box(deck, 2.2, 0.14, 0.9, '#17143a', [0, 0, 0], undefined, 0.06)
  const stick = group(deck, [-0.6, 0.06, 0])
  cyl(stick, 0.05, 0.05, 0.42, '#c9cbe0', [0, 0.21, 0])
  ball(stick, 0.17, '#f0334b', [0, 0.5, 0])
  const keys = ['#ffcf33', '#35c98b', '#ff5c8a'].map((c, i) => cyl(deck, 0.14, 0.15, 0.14, c, [0.1 + i * 0.38, 0.1, (i % 2) * 0.16 - 0.05]))
  eyes(s, 0.17, 0.34, [0, 3.66, 0.56])
  smile(s, 0.12, [0, 3.48, 0.6])
  return (t, k) => {
    const n = Math.floor(t / 2.2) % pics.length
    if (screen.map !== pics[n]) screen.map = pics[n]
    stick.rotation.z = sin(t * 2.3) * 0.35
    stick.rotation.x = cos(t * 1.7) * 0.25
    keys.forEach((b, i) => (b.position.y = 0.1 - max(0, sin(t * 5 + i * 2)) * 0.06))
    s.rotation.z = k > 0 ? sin((1 - k) * PI * 6) * 0.07 * k : 0
    s.position.y = arc(1 - k) * 0.4
  }
}

function tower(g) {
  const c = ['#1f9dff', '#ffcf33', '#ff5c8a', '#35c98b', '#8b5cf6', '#5cc8ff']
  const all = c.map((color, i) => box(g, 2.5 - i * 0.2, 0.6, 2.2 - i * 0.16, color, [(i % 2 ? 1 : -1) * i * 0.05, 0.3 + i * 0.6, 0], undefined, 0.08))
  const top = box(g, 1.3, 0.6, 1.2, '#f0334b', [0, 4.1, 0], undefined, 0.08)
  return (t, k) => {
    top.position.x = sin(t * 1.8) * 1.7
    all.forEach((b, i) => (b.position.x = (i % 2 ? 1 : -1) * i * 0.05 + (k > 0 ? sin((1 - k) * PI * 4 + i * 0.5) * 0.09 * i * k : 0)))
  }
}

function question(g) {
  const b = group(g, [0, 1.9, 0])
  box(b, 2.5, 2.5, 2.5, mat('#ffcf33', { roughness: 0.25 }), [0, 0, 0], undefined, 0.35)
  for (let i = 0; i < 4; i++) {
    const f = group(b, [0, 0, 0], [0, (i * PI) / 2, 0])
    tube(f, [[-0.42, 0.42, 1.28], [-0.2, 0.78, 1.28], [0.25, 0.76, 1.28], [0.42, 0.4, 1.28], [0.12, 0.05, 1.28], [0, -0.28, 1.28]], 0.14, '#ffffff', false, 40)
    ball(f, 0.17, '#ffffff', [0, -0.68, 1.28])
  }
  const coins = Array.from({ length: 5 }, () => {
    const c = coinMesh()
    c.visible = false
    g.add(c)
    return c
  })
  return (t, k) => {
    b.position.y = 1.9 + sin(t * 1.6) * 0.12 + arc((1 - k) * 2.5) * 0.7
    b.rotation.y = sin(t * 0.7) * 0.45
    coins.forEach((c, i) => {
      c.visible = k > 0
      const q = 1 - k
      c.position.set((i - 2) * 1.1 * q, 3 + arc(q) * 2.2, 0.4)
      c.rotation.y = q * 12
    })
  }
}

function finish(g) {
  const gold = mat('#ffc21a', { metalness: 0.4, roughness: 0.2 })
  const cup = group(g, [0, 0, 0])
  box(cup, 1.8, 0.5, 1.8, '#17143a', [0, 0.25, 0], undefined, 0.1)
  cyl(cup, 0.22, 0.6, 0.9, gold, [0, 0.9, 0])
  add(cup, new THREE.SphereGeometry(1.2, 40, 20, 0, PI * 2, PI / 2, PI / 2), gold, [0, 2.5, 0], [1, 1.05, 1])
  cyl(cup, 1.28, 1.2, 0.7, gold, [0, 2.82, 0])
  ring(cup, 1.26, 0.1, gold, [0, 3.17, 0], [PI / 2, 0, 0])
  cyl(cup, 1.14, 1.14, 0.04, '#b97f00', [0, 3.17, 0])
  ;[-1, 1].forEach((s) => ring(cup, 0.5, 0.12, gold, [s * 1.35, 2.45, 0], [0, 0, s > 0 ? -PI / 2 : PI / 2], PI))
  eyes(cup, 0.24, 0.36, [0, 2.65, 1.2], 0.25)
  smile(cup, 0.25, [0, 2.25, 1.2], [0.15, 0, 0], 0.045)
  const bits = Array.from({ length: 40 }, (_, i) => {
    const m = box(g, 0.2, 0.2, 0.05, ['#f0334b', '#ffcf33', '#35c98b', '#ffffff', '#ff5c8a'][i % 5], [0, 0, 0], undefined, 0.02)
    m.castShadow = false
    return m
  })
  return (t, k) => {
    cup.rotation.y = sin(t * 0.9) * 0.25 + k * k * PI * 2
    cup.position.y = arc(1 - k) * 0.7
    bits.forEach((m, i) => {
      const q = (t * (0.12 + (i % 5) * 0.015) + i * 0.137) % 1
      m.position.set(sin(i * 12.9) * 4.2, 7 - q * 7, cos(i * 7.3) * 2.2)
      m.rotation.set(t * 2 + i, t * 1.4 + i, i)
    })
  }
}

export const EXTRA = { platforms: devices, soon, studio: arcade, bonus: tower, faq: question, hq: finish }

/* ---------- Roadside ---------- */
const THING = {
  tree(g, c = '#43b84f') {
    cyl(g, 0.12, 0.17, 1.1, '#a3692f', [0, 0.55, 0])
    ball(g, 0.75, c, [0, 1.65, 0])
    ball(g, 0.5, c, [0.5, 1.35, 0.1])
  },
  cloud(g) {
    ;[[0, 0, 0.6], [0.65, -0.1, 0.45], [-0.65, -0.1, 0.42]].forEach(([x, y, r]) => ball(g, r, '#ffffff', [x, 4.6 + y, 0]))
  },
  flower(g, c = '#ff5f74') {
    cyl(g, 0.06, 0.06, 1.0, '#2f9e44', [0, 0.5, 0])
    for (let i = 0; i < 6; i++) ball(g, 0.24, c, [cos((i / 6) * PI * 2) * 0.32, 1.15 + sin((i / 6) * PI * 2) * 0.32, 0], [1, 1, 0.5])
    ball(g, 0.22, '#ffd23d', [0, 1.15, 0.1])
  },
  balloon(g, c = '#f0334b') {
    ball(g, 0.6, c, [0, 2.9, 0], [1, 1.2, 1])
    cyl(g, 0.02, 0.02, 2.3, '#17143a', [0, 1.15, 0])
  },
  house(g) {
    box(g, 1.3, 1.1, 1.1, '#fff3d6', [0, 0.55, 0])
    add(g, new THREE.ConeGeometry(1.15, 0.85, 4), '#e5383b', [0, 1.5, 0], 1, [0, PI / 4, 0])
    box(g, 0.34, 0.6, 0.08, '#7a4a2b', [0, 0.3, 0.56])
  },
  coral(g, c = '#ff8a5c') {
    ;[[0, 1.5, 0], [0.4, 1.0, 0.35], [-0.4, 1.15, -0.35]].forEach(([x, h, r]) => {
      cyl(g, 0.17, 0.22, h, c, [x, h / 2, 0], [0, 0, -r * 0.6])
      ball(g, 0.2, c, [x + h * 0.5 * sin(r * 0.6), h, 0])
    })
  },
  crystal(g, c = '#35d0ff') {
    gem(g, 0.62, c, [0, 0.7, 0], [0.1, 0.4, 0.15])
    gem(g, 0.38, '#ff4f8b', [0.7, 0.42, 0.2], [0.1, 1, -0.2])
  },
  palm(g) {
    tube(g, [[0, 0, 0], [0.12, 1, 0], [0.4, 2, 0]], 0.13, '#c98a4b', false, 16)
    for (let i = 0; i < 5; i++) ball(g, 0.6, '#35c98b', [0.4 + cos((i / 5) * PI * 2) * 0.5, 2.05, sin((i / 5) * PI * 2) * 0.5], [1, 0.2, 0.36], [0, (-i / 5) * PI * 2, -0.3])
  },
  melon(g) {
    ball(g, 0.6, '#37b24d', [0, 0.55, 0], [1, 0.92, 1])
    ball(g, 0.4, '#ff8a1f', [0.95, 0.36, 0.2], [1, 0.85, 1])
  },
  star(g, c = '#ffcf33') {
    const sh = new THREE.Shape()
    for (let i = 0; i < 10; i++) sh[i ? 'lineTo' : 'moveTo'](cos((i / 10) * PI * 2 + PI / 2) * (i % 2 ? 0.42 : 0.85), sin((i / 10) * PI * 2 + PI / 2) * (i % 2 ? 0.42 : 0.85))
    add(g, new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 4 }), c, [0, 0.95, -0.1])
  },
}

const SCENERY = {
  sigmakraft: [['star', '#ffffff'], ['balloon', '#f0334b'], ['star', '#ff5c8a'], ['balloon', '#1f9dff']],
  'puffo-dash': [['tree'], ['cloud'], ['tree', '#7bd957'], ['cloud']],
  zoovator: [['balloon', '#8b5cf6'], ['palm'], ['balloon', '#ffcf33'], ['palm']],
  raybloom: [['flower'], ['flower', '#8b5cf6'], ['tree'], ['flower', '#ffffff']],
  shellfort: [['house'], ['tree'], ['house'], ['tree', '#7bd957']],
  'tippy-boat': [['palm'], ['cloud'], ['palm'], ['cloud']],
  eeloop: [['coral'], ['coral', '#ff5c8a'], ['coral', '#ffcf33'], ['coral', '#b07bff']],
  moletrain: [['crystal'], ['crystal', '#4be08a'], ['crystal', '#a36bff'], ['crystal']],
  flingstorm: [['melon'], ['tree'], ['melon'], ['cloud']],
  avalunch: [['tree', '#2f9e6b'], ['cloud'], ['tree', '#2f9e6b'], ['house']],
  'colony-ridge': [['crystal'], ['crystal', '#ff8a3d'], ['star'], ['crystal', '#4be08a']],
  'tower-tumble': [['cloud'], ['star'], ['cloud'], ['balloon', '#f0334b']],
  'sticky-tongue': [['flower'], ['melon'], ['flower', '#8b5cf6'], ['tree']],
  'magnet-mayhem': [['house'], ['star'], ['house'], ['star', '#ffffff']],
  'tilty-house': [['tree'], ['house'], ['flower', '#ffffff'], ['cloud']],
  'color-sort': [['balloon', '#12b88f'], ['star'], ['balloon', '#f0334b'], ['star', '#ffffff']],
  'star-lift': [['star'], ['balloon', '#22b8ee'], ['star', '#ffffff'], ['balloon', '#7a45e6']],
  platforms: [['tree'], ['balloon', '#f0334b'], ['star'], ['balloon', '#8b5cf6']],
  soon: [['flower'], ['star', '#ffffff'], ['flower', '#8b5cf6'], ['star', '#ff5c8a']],
  studio: [['palm'], ['house'], ['tree'], ['cloud']],
  bonus: [['star'], ['balloon', '#1f9dff'], ['star', '#ffffff'], ['balloon', '#ffcf33']],
  faq: [['tree'], ['cloud'], ['flower', '#ffffff'], ['cloud']],
  hq: [['balloon', '#f0334b'], ['star'], ['balloon', '#ffcf33'], ['star', '#ffffff']],
}

export function scenery(parent, slug) {
  const spots = [[-9.2, -3.4, 1.15], [-6.6, -6.2, 1.4], [6.4, -4.4, 1.2], [9.4, -2.6, 1]]
  SCENERY[slug].forEach(([kind, c], i) => {
    const g = group(parent, [spots[i][0], 0, spots[i][1]], [0, sin(i * 9 + slug.length) * 0.4, 0])
    g.scale.setScalar(spots[i][2])
    THING[kind](g, c)
  })
}

/* ---------- Big standing letters ---------- */
// Stacked copies of one picture of the word: cheap, and it reads as thick plastic.
export function letters(text, { side = '#17143a', front = '#ffffff', height = 1.7, max: maxW = 9 } = {}) {
  const c = document.createElement('canvas')
  const x = c.getContext('2d')
  const font = '200px "Bagel Fat One", sans-serif'
  x.font = font
  const w = Math.ceil(x.measureText(text).width) + 40
  c.width = w
  c.height = 250
  x.font = font
  x.fillStyle = '#fff'
  x.textBaseline = 'middle'
  x.fillText(text, 20, 132)
  const tex = new THREE.CanvasTexture(c)
  tex.anisotropy = 8
  const h = Math.min(height, (maxW * 250) / w)
  const geo = new THREE.PlaneGeometry((h * w) / 250, h)
  const g = new THREE.Group()
  const N = 9
  const look = (color) => new THREE.MeshBasicMaterial({ map: tex, color, alphaTest: 0.5, toneMapped: false })
  const layers = Array.from({ length: N - 1 }, (_, i) => geo.clone().translate(0, 0, i * 0.045))
  g.add(new THREE.Mesh(mergeGeometries(layers), look(side)))
  g.add(new THREE.Mesh(geo.translate(0, 0, (N - 1) * 0.045), look(front)))
  return g
}

export { crown }
