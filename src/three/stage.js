// Shared 3D set-up, and the single toy on the game pages.
import { bake, rehearse } from './bake.js'
import { THREE } from './kit.js'
import { roomLight } from './room.js'
import { BUILD } from './toys.js'

const POKE = 1.5 // seconds
// Toys that reach far out are drawn a little smaller: [scale, shift to the side]
const FRAME = { 'puffo-dash': [0.94, -0.35], zoovator: [0.92, 0], moletrain: [0.86, -0.4], 'tippy-boat': [0.95, 0] }
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function makeRenderer(canvas) {
  // Screens with fine pixels do not need the extra edge smoothing.
  const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: (window.devicePixelRatio || 1) < 2, powerPreference: 'high-performance' })
  r.debug.checkShaderErrors = import.meta.env.DEV // asking for errors blocks the page
  r.shadowMap.enabled = true
  r.shadowMap.type = THREE.PCFShadowMap
  r.toneMapping = THREE.NeutralToneMapping
  return r
}

// Draw nothing before `ready`: that would make every material twice.
export function makeScene(renderer, shadow = 6) {
  const scene = new THREE.Scene()
  scene.environmentIntensity = 0.62
  const ready = roomLight(renderer).then((t) => {
    scene.environment = t
  })
  const key = new THREE.DirectionalLight('#fff6e8', 2.5)
  key.position.set(-3.5, 8, 6)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.radius = 5
  key.shadow.normalBias = 0.03
  Object.assign(key.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow, near: 1, far: 24 })
  scene.add(key, new THREE.HemisphereLight('#ffffff', '#ffd9c0', 0.75))
  return { scene, key, ready }
}

// Runs fn every frame, but only while the canvas is on screen.
export function runWhileSeen(canvas, fn) {
  let raf = 0
  let seen = false
  let last = 0
  const loop = (now) => {
    raf = requestAnimationFrame(loop)
    const dt = (now - last) / 1000
    last = now
    if (dt > 0) fn(Math.min(0.05, dt))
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
  const io = new IntersectionObserver((list) => {
    seen = list.at(-1).isIntersecting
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

// Keeps the picture as big as the canvas. draw() repaints at once, because
// changing the size wipes the picture.
export function fit(canvas, renderer, onSize, draw = () => {}) {
  let was = [0, 0]
  let scale = 1
  let slow = 0
  let frames = 0
  const size = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    was = [w, h]
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5) * scale)
    renderer.setSize(w, h, false)
    onSize(w, h)
  }
  const ro = new ResizeObserver(() => {
    if (canvas.clientWidth === was[0] && canvas.clientHeight === was[1]) return
    size()
    draw()
  })
  ro.observe(canvas)
  size()
  const stop = () => ro.disconnect()
  // Call with every frame time: a device that is slow all the time, not just
  // once, gets a slightly softer picture.
  stop.watch = (dt) => {
    frames += 1
    if (dt > 1 / 48) slow += 1
    if (frames < 45) return
    if (slow > 27 && Math.min(window.devicePixelRatio || 1, 1.5) * scale > 0.84) {
      scale -= 0.15
      size()
    }
    frames = slow = 0
  }
  return stop
}

// One toy on its own stage: drag to turn it, tap to see its trick.
export async function createStage(canvas, slug) {
  const renderer = makeRenderer(canvas)
  const { scene, ready } = makeScene(renderer)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ color: '#0c1440', opacity: 0.26 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100)
  const holder = new THREE.Group()
  const body = new THREE.Group()
  holder.add(body)
  scene.add(holder)
  const [s, shift] = FRAME[slug] || [1, 0]
  body.scale.setScalar(s)
  body.position.x = shift
  const tick = BUILD[slug](body)
  const looks = []
  body.traverse((o) => o.userData.look && looks.push(o.userData))
  bake(holder, rehearse(tick), looks.map((l) => l.look))

  const quiet = calm()
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 }
  let time = 0
  let poke = 1
  let drag = null
  let turn = 0
  const draw = () => scene.environment && renderer.render(scene, camera)
  const size = fit(canvas, renderer, (w, h) => {
    const half = Math.tan((camera.fov * Math.PI) / 360)
    camera.aspect = w / h
    camera.position.set(0, 2.5, Math.max(5.1 / (2 * half), 5.5 / (2 * half * camera.aspect)))
    camera.lookAt(0, 1.85, 0)
    camera.updateProjectionMatrix()
  }, draw)
  await ready
  await renderer.compileAsync(scene, camera)
  runWhileSeen(canvas, (dt) => {
    size.watch(dt)
    time += quiet ? 0 : dt
    poke = Math.max(0, poke - dt / POKE)
    if (!drag) turn += (0 - turn) * Math.min(1, dt * 3)
    ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 6)
    ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 6)
    holder.rotation.y = ptr.sx * 0.42 + turn + Math.sin(time * 0.6) * 0.1
    holder.rotation.x = ptr.sy * 0.07
    tick(time, poke)
    looks.forEach(({ look, r }) => {
      look.position.x = ptr.sx * r * 0.36
      look.position.y = -ptr.sy * r * 0.3
    })
    draw()
  })

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      ptr.x = (e.clientX / window.innerWidth) * 2 - 1
      ptr.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!drag) return
    if (Math.abs(e.clientX - drag.x) > 6) drag.moved = true
    turn = drag.turn + (e.clientX - drag.x) / 130
  }, { passive: true })
  canvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, turn, moved: false }
  })
  window.addEventListener('pointerup', () => {
    if (drag && !drag.moved && poke < 0.35) poke = 1
    drag = null
  })
  window.addEventListener('pointercancel', () => {
    drag = null
  })
}
