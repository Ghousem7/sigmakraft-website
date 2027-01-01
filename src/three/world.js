// The whole site as one toy world. The page scroll drives the car; every stop
// on the road has a toy. Between the stops: coins, hills and walls to smash.
import { bake, rehearse, single } from './bake.js'
import { THREE, box, cyl } from './kit.js'
import { BUILD } from './toys.js'
import { EXTRA, coinMesh, kart, letters, scenery } from './extras.js'
import { calm, fit, makeRenderer, makeScene, runWhileSeen } from './stage.js'

const GAP = 24
const WHITE = new THREE.Color('#ffffff')
const PARK = 0.6 // the car stops a little past the toy
const { sin, cos, PI, min, max, abs, exp } = Math
const SIZE = { sigmakraft: 0.95, moletrain: 0.92, 'tippy-boat': 0.95, soon: 0.95 }

// Follows a target like a good camera: speeds up and slows down, never jerks.
function follow(s, to, time, dt) {
  const w = 2 / time
  const k = w * dt
  const e = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k)
  const d = s.at - to
  const t = (s.v + w * d) * dt
  s.v = (s.v - w * t) * e
  s.at = to + (d + t) * e
}

const roadZ = (x) => 3.3 + sin((x / GAP) * PI * 2) * 0.8
// Every second gap has a hill, the others have a wall.
const hilly = (gap) => gap >= 0 && gap % 2 === 0
const roadY = (x) => {
  const gap = Math.floor(x / GAP)
  if (!hilly(gap)) return 0
  const u = x / GAP - gap - 0.5
  return 1.5 * exp(-((u / 0.12) ** 2))
}

function roadMesh(from, to) {
  const pos = []
  const idx = []
  const n = Math.ceil((to - from) / 0.4)
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n
    const y = roadY(x) + 0.07
    const z = roadZ(x)
    // top back, top front, again for the skirts so the edges stay sharp
    pos.push(x, y, z - 1.15, x, y, z + 1.15, x, y, z + 1.15, x, 0, z + 1.15, x, y, z - 1.15, x, 0, z - 1.15)
    if (i === n) break
    const a = i * 6
    const b = a + 6
    idx.push(a, a + 1, b, b, a + 1, b + 1)
    idx.push(a + 2, a + 3, b + 2, b + 2, a + 3, b + 3)
    idx.push(a + 4, b + 4, a + 5, b + 4, b + 5, a + 5)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

export async function createWorld(canvas, { stops, onCoin, onSmash, onPoke, onProgress, onLost }) {
  // Never wait long for the letter font: the world matters more.
  const font = document.fonts.load('200px "Bagel Fat One"', stops.map((s) => s.word).join(''))
  await Promise.race([font, new Promise((r) => setTimeout(r, 2500))]).catch(() => {})
  const renderer = makeRenderer(canvas)
  const { scene, key, ready } = makeScene(renderer, 12)
  scene.add(key.target)
  key.shadow.camera.far = 40
  key.shadow.camera.updateProjectionMatrix()
  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 120)
  const quiet = calm()
  const n = stops.length
  const colors = stops.map((s) => new THREE.Color(s.bg))
  const bg = colors[0].clone()

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.ShadowMaterial({ color: '#0c1440', opacity: 0.24 }))
  floor.rotation.x = -PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  const road = new THREE.Mesh(roadMesh(-GAP, n * GAP), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, side: THREE.DoubleSide }))
  road.receiveShadow = road.castShadow = true
  scene.add(road)
  const dashGeo = new THREE.BoxGeometry(0.8, 0.03, 0.14)
  const dashes = new THREE.InstancedMesh(dashGeo, new THREE.MeshBasicMaterial({ color: '#ffcf33', toneMapped: false }), Math.ceil(((n + 1) * GAP) / 1.8))
  const o = new THREE.Object3D()
  for (let i = 0; i < dashes.count; i++) {
    const x = -GAP + i * 1.8
    const y = roadY(x)
    o.position.set(x, y + 0.09, roadZ(x))
    o.rotation.set(0, -Math.atan((roadZ(x + 0.1) - roadZ(x)) / 0.1), Math.atan((roadY(x + 0.1) - y) / 0.1), 'YZX')
    o.updateMatrix()
    dashes.setMatrixAt(i, o.matrix)
  }
  scene.add(dashes)

  // Paper hills behind, always one shade deeper than the ground colour.
  const hillMat = new THREE.MeshBasicMaterial({ color: bg, toneMapped: false })
  const hills = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 40, 20), hillMat, n * 4 + 8)
  for (let i = 0; i < hills.count; i++) {
    o.position.set(-GAP * 1.5 + (i * GAP) / 3.6, -0.5, -19 - (i % 3) * 3)
    o.rotation.set(0, 0, 0)
    o.scale.set(6 + (i % 4) * 1.5, 3.4 + ((i * 7) % 5) * 0.9, 1.5)
    o.updateMatrix()
    hills.setMatrixAt(i, o.matrix)
  }
  hills.frustumCulled = dashes.frustumCulled = false
  scene.add(hills)

  /* ---------- Stops ---------- */
  const made = stops.map(() => null)
  const build = (i) => {
    const { slug, word, light } = stops[i]
    const region = new THREE.Group()
    region.position.x = i * GAP
    const base = new THREE.Group()
    cyl(base, 2.9, 3.05, 0.3, '#ffffff', [0, 0.15, 0], undefined, 72)
    base.position.z = -1.9
    const body = new THREE.Group()
    body.position.y = 0.3
    body.scale.setScalar(SIZE[slug] || 1)
    base.add(body)
    base.userData.i = i
    const tick = (BUILD[slug] || EXTRA[slug])(body)
    const looks = []
    body.traverse((m) => m.userData.look && looks.push(m.userData))
    region.add(base)
    const name = letters(word, { side: light ? '#0c1f7a' : '#17143a', max: 9.5 })
    name.position.set(0, 5.3, -4.6)
    region.add(name)
    scenery(region, slug)
    bake(region, rehearse(tick), [base, name, ...looks.map((l) => l.look)])
    region.visible = false
    return { region, base, body, name, tick, looks, poke: 0 }
  }

  // Only stops in view are part of the scene; the rest cost nothing at all.
  const show = (s, on) => {
    if (s.region.visible === on) return
    s.region.visible = on
    if (on) scene.add(s.region)
    else scene.remove(s.region)
  }

  /* ---------- Coins and walls ---------- */
  const coins = []
  const brickGeo = box(new THREE.Group(), 0.5, 0.46, 0.55, '#ffffff', undefined, undefined, 0.08).geometry
  const coinPart = single(coinMesh())
  const coinPile = new THREE.InstancedMesh(coinPart.geometry, coinPart.material, 16)
  coinPile.castShadow = true
  coinPile.frustumCulled = false
  scene.add(coinPile)
  const walls = []
  for (let g = 0; g < n - 1; g++) {
    for (let k = 0; k < 7; k++) {
      const x = (g + 0.26 + k * 0.08) * GAP
      // Over the wall the coins hang high: jump for them.
      const high = !hilly(g) && k > 1 && k < 5
      coins.push({ x, y: roadY(x) + (high ? 2.7 : 0.95), z: roadZ(x), got: 0 })
    }
    if (hilly(g)) continue
    const x = (g + 0.5) * GAP
    const bricks = []
    for (let i = 0; i < 12; i++) {
      const row = Math.floor(i / 4)
      const home = new THREE.Vector3(x, 0.32 + row * 0.5, roadZ(x) - 0.87 + (i % 4) * 0.58 + (row % 2) * 0.1)
      bricks.push({ home, pos: home.clone(), rot: new THREE.Euler(), v: new THREE.Vector3(), spin: new THREE.Vector3() })
    }
    const mesh = new THREE.InstancedMesh(brickGeo, new THREE.MeshStandardMaterial({ color: ['#f0334b', '#ff8a3d', '#1f9dff', '#8b5cf6'][walls.length % 4], roughness: 0.27 }), 12)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.frustumCulled = false
    scene.add(mesh)
    walls.push({ x, hit: false, fresh: true, bricks, mesh })
  }

  /* ---------- Car ---------- */
  const car = new THREE.Group()
  const carTick = kart(car)
  const carLooks = []
  car.traverse((m) => m.userData.look && carLooks.push(m.userData.look))
  bake(car, (look) => {
    for (let t = 0; t < 4; t += 0.31) {
      carTick(t, 0.1, t * 4, t % 1)
      look()
    }
  }, carLooks)
  scene.add(car)
  let target = 0
  let x = PARK - 7 // it drives in from the left when the page opens
  let air = 0
  let vy = 0
  let speed = 0
  const run = { at: x, v: 0 }
  const cam = { at: 0, v: 0 }
  let mouse = null
  let time = 0
  let wide = true
  let sign = [1, 5.3] // size and height of the big names
  let dist = 18
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 }

  const stopFit = fit(canvas, renderer, (w, h) => {
    camera.aspect = w / h
    wide = camera.aspect > 1.1
    const half = Math.tan((camera.fov * PI) / 360)
    // Narrow screens need smaller names, low ones lower names (the buttons are on top).
    sign = wide ? [1, h < 520 ? 4.3 : 5.3] : [0.84, camera.aspect > 0.52 ? 4.2 : 5.1]
    dist = max(18.6, (wide ? 13.5 : 7.4) / (2 * half * camera.aspect))
    camera.updateProjectionMatrix()
  }, () => scene.environment && renderer.render(scene, camera))

  let paused = false
  let odd = false
  renderer.shadowMap.autoUpdate = false
  const frame = (dt) => {
    if (paused) return
    stopFit.watch(dt)
    time += quiet ? 0 : dt
    const want = target * GAP + PARK
    if (abs(want - run.at) > GAP * 1.7) {
      run.at = want - Math.sign(want - run.at) * GAP * 0.7 // long trips skip the middle
      cam.at = run.at - PARK
      cam.v = run.v = 0
    }
    follow(run, want, quiet ? 0.02 : 0.32, dt)
    x = run.at
    speed = run.v
    if (air > 0 || vy > 0) {
      vy -= 24 * dt
      air = max(0, air + vy * dt)
      if (!air) vy = 0
    }
    const gy = roadY(x)
    const y = gy + air
    car.position.set(x, y + 0.07, roadZ(x))
    car.rotation.set(0, -Math.atan((roadZ(x + 0.1) - roadZ(x - 0.1)) / 0.2), Math.atan((roadY(x + 0.3) - roadY(x - 0.3)) / 0.6) * (air ? 0.3 : 1), 'YZX')
    carTick(time, dt, speed, min(1, air))

    const p = (x - PARK) / GAP
    ptr.sx += (ptr.x - ptr.sx) * min(1, dt * 5)
    ptr.sy += (ptr.y - ptr.sy) * min(1, dt * 5)

    // Ground colour: hold it around each stop, blend in the middle of the gap.
    const a = min(n - 1, max(0, Math.floor(p)))
    const f = min(1, max(0, (p - a - 0.44) / 0.12))
    bg.copy(colors[a]).lerp(colors[min(n - 1, a + 1)], f * f * (3 - 2 * f)).lerp(WHITE, sin(f * PI) * 0.45)
    renderer.setClearColor(bg, 1)
    hillMat.color.copy(bg).multiplyScalar(0.9)

    for (let i = 0; i < n; i++) {
      const off = i - p
      const s = made[i]
      show(s, abs(off) < 0.98)
      if (!s.region.visible) continue
      s.poke = max(0, s.poke - dt / 1.5)
      const front = max(0, 1 - abs(off) * 2)
      s.base.rotation.y = -off * 0.9 + ptr.sx * 0.35 * front + sin(time * 0.6) * 0.1
      s.tick(time + i * 3, s.poke)
      s.name.scale.setScalar(sign[0])
      s.name.position.x = wide || i % 2 ? 0 : -0.55 // the camera looks from the side at every second stop
      s.name.position.y = sign[1] + sin(time * 1.4 + i) * 0.08
      s.name.rotation.y = -ptr.sx * 0.12
      s.looks.forEach(({ look, r }) => {
        look.position.x = ptr.sx * r * 0.36
        look.position.y = -ptr.sy * r * 0.3
      })
    }

    let shown = 0
    for (const c of coins) {
      if (abs(c.x - x) > GAP * 0.8 || c.got === 1) continue
      if (!c.got && abs(c.x - x) < 1.0 && abs(c.y - y - 0.8) < 1.15) {
        c.got = 0.001
        onCoin()
      }
      if (c.got) c.got = min(1, c.got + dt * 2.6)
      if (shown === 16) continue
      o.position.set(c.x, c.y + sin(time * 3 + c.x) * 0.06 + c.got * 2.2, c.z)
      o.rotation.set(0, time * 2.6 + c.x + c.got * 14, 0)
      o.scale.setScalar(1 - c.got * 0.7)
      o.updateMatrix()
      coinPile.setMatrixAt(shown++, o.matrix)
    }
    coinPile.count = shown
    coinPile.instanceMatrix.needsUpdate = true

    walls.forEach((w) => {
      w.mesh.visible = abs(w.x - x) < GAP * 0.85
      if (!w.mesh.visible) {
        // Rebuild it while nobody is looking.
        if (w.hit) {
          w.hit = false
          w.fresh = true
          w.bricks.forEach((b) => (b.pos.copy(b.home), b.rot.set(0, 0, 0)))
        }
        return
      }
      if (!w.hit && abs(w.x - x) < 1.35 && air < 1.35) {
        w.hit = true
        const dir = Math.sign(speed) || 1
        const pow = min(11, 4 + abs(speed) * 0.5)
        w.bricks.forEach((b, i) => {
          b.v.set(dir * pow * (0.6 + ((i * 7) % 5) * 0.14), 3.5 + ((i * 5) % 7) * 0.9, (b.home.z - car.position.z) * 4 + sin(i * 3) * 1.5)
          b.spin.set(sin(i * 5) * 7, cos(i * 3) * 6, -dir * 7)
        })
        onSmash()
      }
      if (!w.hit && !w.fresh) return
      w.fresh = false
      w.bricks.forEach((b, i) => {
        if (b.v.lengthSq() > 0.01) {
          b.v.y -= 20 * dt
          b.pos.addScaledVector(b.v, dt)
          b.rot.x += b.spin.x * dt
          b.rot.y += b.spin.y * dt
          b.rot.z += b.spin.z * dt
          if (b.pos.y < 0.25) {
            b.pos.y = 0.25
            if (b.v.y < -1.5) {
              b.v.set(b.v.x * 0.6, -b.v.y * 0.38, b.v.z * 0.6)
              b.spin.multiplyScalar(0.55)
            } else {
              b.v.set(0, 0, 0)
              b.rot.set(0, b.rot.y, 0)
            }
          }
        }
        o.position.copy(b.pos)
        o.rotation.copy(b.rot)
        o.scale.setScalar(1)
        o.updateMatrix()
        w.mesh.setMatrixAt(i, o.matrix)
      })
      w.mesh.instanceMatrix.needsUpdate = true
    })

    // At a stop the toy stands beside the text card; on a phone above it.
    const still = cos(min(0.5, abs(p - Math.round(p))) * PI)
    follow(cam, x - PARK - (wide ? 3.1 * still : 0) + (1 - still) * 1.5, quiet ? 0.02 : 0.2, dt)
    const camX = cam.at
    const yaw = quiet ? 0 : 0.2 * cos(p * PI) * (wide ? 1 : 0.5) + ptr.sx * 0.05
    const view = 2 * dist * Math.tan((camera.fov * PI) / 360)
    const low = wide ? 2.4 : 3.1 - view * 0.21
    camera.position.set(camX + sin(yaw) * dist, 7.2 * (dist / 17.5) + ptr.sy * 0.5, cos(yaw) * dist)
    camera.lookAt(camX, low, 0)
    key.position.set(camX - 5, 12, 10)
    key.target.position.set(camX + 1, 0, 0)
    floor.position.x = camX
    renderer.shadowMap.needsUpdate = odd = !odd // shadows at half the pace look the same
    renderer.render(scene, camera)

    if (mouse) {
      const c = mouse.target === canvas && hit(mouse) !== null ? 'pointer' : ''
      if (canvas.style.cursor !== c) canvas.style.cursor = c
      mouse = null
    }
  }

  // What is under the pointer? Plain balls around the car and the toys are enough.
  const ray = new THREE.Raycaster()
  const zone = new THREE.Sphere()
  const hit = (e) => {
    ray.setFromCamera(new THREE.Vector2((e.clientX / canvas.clientWidth) * 2 - 1, 1 - (e.clientY / canvas.clientHeight) * 2), camera)
    zone.center.copy(car.position).y += 0.9
    zone.radius = 1.35
    if (ray.ray.intersectsSphere(zone)) return 'car'
    const i = made.findIndex((s, k) => s.region.visible && ray.ray.intersectsSphere(zone.set(zone.center.set(k * GAP, 2.2, -1.9), 2.4)))
    return i < 0 ? null : i
  }

  /* ---------- Get everything ready before the curtain opens ---------- */
  const breath = () => new Promise((r) => setTimeout(r, 0))
  // Resolves when the graphics chip has really finished what it was given.
  const gl = renderer.getContext()
  const limit = performance.now() + 20000
  const settled = async () => {
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    gl.flush()
    do await new Promise((r) => setTimeout(r, 8))
    while (sync && gl.getSyncParameter(sync, gl.SYNC_STATUS) === gl.UNSIGNALED && performance.now() < limit)
    gl.deleteSync(sync)
  }
  await ready
  for (let i = 0; i < n; i++) {
    made[i] = build(i)
    renderer.compile(made[i].region, camera, scene) // goes on in the background
    onProgress((i + 1) / n * 0.6)
    await breath()
  }
  // Let the graphics driver prepare all materials in the background...
  await renderer.compileAsync(scene, camera)
  onProgress(0.8)
  // ...and send each stop to the graphics chip once, so no stop stutters later.
  for (let i = 0; i < n; i++) {
    made.forEach((s, k) => show(s, k === i))
    renderer.shadowMap.needsUpdate = true
    camera.position.set(i * GAP, 7, dist)
    camera.lookAt(i * GAP, 2.4, 0)
    key.position.set(i * GAP - 5, 12, 10)
    key.target.position.set(i * GAP + 1, 0, 0)
    renderer.render(scene, camera)
    await settled()
    onProgress(0.8 + ((i + 1) / n) * 0.2)
  }

  const stopRun = runWhileSeen(canvas, frame)
  const off = []
  const on = (el, ev, fn) => {
    el.addEventListener(ev, fn, { passive: true })
    off.push(() => el.removeEventListener(ev, fn))
  }
  const api = {
    setProgress: (p) => (target = p),
    pause: (on) => (paused = on),
    jump() {
      if (air) return false
      vy = 9.4
      air = 0.001
      return true
    },
    poke(i) {
      const s = made[i]
      if (s.poke < 0.35) s.poke = 1
      onPoke(i)
    },
    dispose() {
      stopFit()
      stopRun()
      off.forEach((fn) => fn())
      renderer.dispose()
    },
  }
  on(window, 'pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    ptr.x = (e.clientX / window.innerWidth) * 2 - 1
    ptr.y = (e.clientY / window.innerHeight) * 2 - 1
    mouse = e
  })
  on(canvas, 'webglcontextlost', () => onLost(true))
  on(canvas, 'webglcontextrestored', () => onLost(false))
  on(canvas, 'click', (e) => {
    const h = hit(e)
    if (h === 'car') api.jump()
    else if (h !== null) api.poke(h)
  })
  return api
}
