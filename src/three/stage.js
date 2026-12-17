// The 3D stage: shows one toy in the middle and its neighbours at the sides.
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { THREE } from './kit.js'
import { BUILD } from './toys.js'

const POKE = 1.5 // seconds
// Toys that reach far out are drawn a little smaller: [scale, shift to the side]
const FRAME = { sigmakraft: [0.84, 0], 'puffo-dash': [0.94, -0.35], zoovator: [0.92, 0], moletrain: [0.86, -0.4], 'tippy-boat': [0.95, 0] }
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function makeRenderer(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  r.shadowMap.enabled = true
  r.shadowMap.type = THREE.PCFShadowMap
  r.toneMapping = THREE.NeutralToneMapping
  return r
}

export function makeScene(renderer, shadow = 6) {
  const scene = new THREE.Scene()
  const pm = new THREE.PMREMGenerator(renderer)
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.62
  pm.dispose()
  const key = new THREE.DirectionalLight('#fff6e8', 2.5)
  key.position.set(-3.5, 8, 6)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.radius = 5
  key.shadow.normalBias = 0.03
  Object.assign(key.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow, near: 1, far: 24 })
  scene.add(key, new THREE.HemisphereLight('#ffffff', '#ffd9c0', 0.75))
  return { scene, key }
}

// Runs fn every frame, but only while the canvas is on screen.
export function runWhileSeen(canvas, fn) {
  let raf = 0
  let seen = false
  let last = 0
  const loop = (now) => {
    raf = requestAnimationFrame(loop)
    fn(Math.min(0.05, (now - last) / 1000 || 0.016))
    last = now
  }
  const set = () => {
    const on = seen && !document.hidden
    if (on && !raf) {
      last = performance.now()
      raf = requestAnimationFrame(loop)
    } else if (!on && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting
    set()
  })
  io.observe(canvas)
  document.addEventListener('visibilitychange', set)
  return () => {
    io.disconnect()
    document.removeEventListener('visibilitychange', set)
    cancelAnimationFrame(raf)
  }
}

export function fit(canvas, renderer, onSize) {
  let scale = 1
  let slow = 0
  let frames = 0
  const size = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 700 ? 1.75 : 1.5) * scale)
    renderer.setSize(w, h, false)
    onSize(w, h)
  }
  const ro = new ResizeObserver(size)
  ro.observe(canvas)
  size()
  const stop = () => ro.disconnect()
  // Call with every frame time: a slow device gets a slightly softer picture.
  stop.watch = (dt) => {
    frames += 1
    slow += dt
    if (frames < 60) return
    if (slow / frames > 1 / 42 && scale > 0.7) {
      scale -= 0.15
      size()
    }
    frames = slow = 0
  }
  return stop
}

export function createStage(canvas, { slugs, index = 0, onIndex = () => {}, onPoke = () => {}, lift = 0 }) {
  const renderer = makeRenderer(canvas)
  const { scene } = makeScene(renderer)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ color: '#0c1440', opacity: 0.26 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100)
  const n = slugs.length
  const toys = slugs.map(() => null)
  const toy = (i) => {
    if (!toys[i]) {
      const holder = new THREE.Group()
      const body = new THREE.Group()
      holder.add(body)
      const [s, x] = FRAME[slugs[i]] || [1, 0]
      body.scale.setScalar(s)
      body.position.x = x
      const tick = BUILD[slugs[i]](body)
      const looks = []
      body.traverse((o) => o.userData.look && looks.push(o.userData))
      holder.userData = { i }
      scene.add(holder)
      toys[i] = { holder, body, tick, looks, poke: 0 }
    }
    return toys[i]
  }
  let target = index
  let pos = index
  let drag = null
  let time = 0
  let wide = true
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 }
  const quiet = calm()
  const mod = (i) => ((i % n) + n) % n

  const stopFit = fit(canvas, renderer, (w, h) => {
    const a = w / h
    wide = a > 1
    camera.aspect = a
    // Keep about 5.4 units of width and 5 of height in view on every screen.
    const half = Math.tan((camera.fov * Math.PI) / 360)
    const d = Math.max(5.1 / (2 * half), (n > 1 ? 4.9 : 5.5) / (2 * half * a))
    camera.position.set(0, 2.5, d)
    camera.lookAt(0, 1.85 + lift, 0)
    camera.updateProjectionMatrix()
  })

  const stopRun = runWhileSeen(canvas, (dt) => {
    time += quiet ? 0 : dt
    if (!drag) pos += (target - pos) * (quiet ? 1 : 1 - Math.exp(-dt * 7))
    ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 6)
    ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 6)
    const gap = wide ? Math.min(6.4, 3.1 + camera.aspect * 1.7) : 5.2
    for (let i = 0; i < n; i++) {
      let off = mod(i - pos)
      if (off > n / 2) off -= n
      const near = Math.abs(off) < 1.6
      if (!near) {
        if (toys[i]) toys[i].holder.visible = false
        continue
      }
      const t = toy(i)
      const side = Math.min(1, Math.abs(off))
      t.holder.visible = true
      t.holder.position.set(off * gap, 0, -side * 3.2)
      t.holder.scale.setScalar(1 - side * 0.16)
      t.poke = Math.max(0, t.poke - dt / POKE)
      const front = 1 - side
      t.holder.rotation.y = -off * 0.5 + ptr.sx * 0.42 * front + Math.sin(time * 0.6) * 0.1 * front
      t.holder.rotation.x = ptr.sy * 0.07 * front
      t.tick(time + i * 3, t.poke)
      t.looks.forEach(({ look, r }) => {
        look.position.x = ptr.sx * r * 0.36
        look.position.y = -ptr.sy * r * 0.3
      })
    }
    renderer.render(scene, camera)
  })

  const api = {
    go(i) {
      let d = mod(i) - mod(target)
      if (d > n / 2) d -= n
      if (d < -n / 2) d += n
      target += d
      onIndex(mod(target))
    },
    step: (d) => api.go(mod(target) + d),
    poke() {
      const t = toy(mod(target))
      if (t.poke < 0.35) t.poke = 1
      onPoke()
    },
    dispose() {
      stopFit()
      stopRun()
      off.forEach((f) => f())
      renderer.dispose()
    },
  }

  const ray = new THREE.Raycaster()
  const hit = (e) => {
    const r = canvas.getBoundingClientRect()
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera)
    const h = ray.intersectObjects(toys.filter((t) => t?.holder.visible).map((t) => t.holder), true)[0]
    let o = h?.object
    while (o && o.userData.i === undefined) o = o.parent
    return o ? o.userData.i : -1
  }
  const off = []
  const on = (el, ev, fn, o) => {
    el.addEventListener(ev, fn, o)
    off.push(() => el.removeEventListener(ev, fn, o))
  }
  on(window, 'pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      ptr.x = (e.clientX / window.innerWidth) * 2 - 1
      ptr.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!drag) return
    const dx = e.clientX - drag.x
    if (Math.abs(dx) > 6) drag.moved = true
    if (n > 1) pos = drag.pos - dx / (canvas.clientWidth * (wide ? 0.45 : 0.8))
    else ptr.x = Math.max(-2.4, Math.min(2.4, dx / 120))
  }, { passive: true })
  on(canvas, 'pointerdown', (e) => {
    drag = { x: e.clientX, pos, moved: false }
  })
  const up = (e) => {
    if (!drag) return
    const d = drag
    drag = null
    if (e.type === 'pointercancel') return
    if (!d.moved) {
      const i = hit(e)
      if (i >= 0 && i !== mod(target)) api.go(i)
      else api.poke()
      return
    }
    if (n === 1) return
    const dx = e.clientX - d.x
    const to = Math.abs(pos - d.pos) > 0.5 ? Math.round(pos) : Math.abs(dx) > 40 ? Math.round(d.pos) - Math.sign(dx) : Math.round(d.pos)
    target = to
    onIndex(mod(target))
  }
  on(window, 'pointerup', up)
  on(window, 'pointercancel', up)
  on(canvas, 'mousemove', (e) => {
    canvas.style.cursor = drag ? 'grabbing' : hit(e) >= 0 ? 'pointer' : 'grab'
  })
  toy(mod(index))
  return api
}

export const has3d = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}
