// The bonus game: a 3D block stacker. tap() starts a round or drops a block.
import { THREE, box } from './kit.js'
import { fit, makeRenderer, makeScene, runWhileSeen } from './stage.js'

const H = 0.55
const SIZE = 3
const SNAP = 0.14
const COLORS = ['#1f9dff', '#ffcf33', '#ff5c8a', '#35c98b', '#ff8a3d', '#8b5cf6', '#5cc8ff', '#f0334b']

export async function createStack(canvas, { onState }) {
  const renderer = makeRenderer(canvas)
  const { scene, key, ready } = makeScene(renderer, 7)
  scene.add(key.target)
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  const tower = new THREE.Group()
  scene.add(tower)
  let blocks = []
  let scraps = []
  let cur = null
  let phase = 'idle'
  let score = 0
  let camY = 0

  const make = (b, i) => {
    const mesh = box(tower, b.w, H, b.d, COLORS[i % COLORS.length], [b.x, b.y, b.z], undefined, 0.07)
    return { ...b, mesh }
  }
  const drop = (o) => {
    tower.remove(o.mesh)
    o.mesh.geometry.dispose()
  }
  const next = () => {
    const top = blocks.at(-1)
    const axis = blocks.length % 2 ? 'x' : 'z'
    const from = blocks.length % 4 < 2 ? -1 : 1
    cur = make({ x: top.x, z: top.z, w: top.w, d: top.d, y: top.y + H, [axis]: top[axis] + from * 4 }, blocks.length)
    Object.assign(cur, { axis, dir: -from, speed: Math.min(3.1 + score * 0.14, 7) })
  }
  const reset = () => {
    ;[...blocks, ...scraps, ...(cur ? [cur] : [])].forEach(drop)
    blocks = []
    scraps = []
    cur = null
    score = 0
    blocks.push(make({ x: 0, z: 0, w: SIZE, d: SIZE, y: H / 2 }, 0))
  }
  const fall = (b, vx = 0, vz = 0) => scraps.push({ ...b, vx, vz, vy: 0 })

  const tap = () => {
    if (phase !== 'playing') {
      reset()
      phase = 'playing'
      next()
      onState(phase, 0)
      return
    }
    const top = blocks.at(-1)
    const { axis } = cur
    const side = axis === 'x' ? 'w' : 'd'
    const off = cur[axis] - top[axis]
    const left = top[side] - Math.abs(off)
    const i = blocks.length
    if (left <= 0.08) {
      fall(cur, axis === 'x' ? cur.dir : 0, axis === 'z' ? cur.dir : 0)
      cur = null
      phase = 'over'
      onState(phase, score)
      return
    }
    const b = { x: cur.x, z: cur.z, w: cur.w, d: cur.d, y: cur.y }
    drop(cur)
    if (Math.abs(off) < SNAP) b[axis] = top[axis]
    else {
      const s = Math.sign(off)
      const cut = { ...b, [side]: Math.abs(off), [axis]: top[axis] + s * (top[side] / 2 + Math.abs(off) / 2) }
      fall(make(cut, i), axis === 'x' ? s : 0, axis === 'z' ? s : 0)
      b[side] = left
      b[axis] = top[axis] + off / 2
    }
    const placed = make(b, i)
    placed.pop = 1
    blocks.push(placed)
    score += 1
    next()
    onState(phase, score)
  }

  const stopFit = fit(canvas, renderer, (w, h) => {
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  })
  await ready
  const stopRun = runWhileSeen(canvas, (dt) => {
    if (cur && phase === 'playing') {
      const mid = blocks.at(-1)[cur.axis]
      cur[cur.axis] += cur.dir * cur.speed * dt
      if (Math.abs(cur[cur.axis] - mid) > 4) {
        cur.dir = -Math.sign(cur[cur.axis] - mid)
        cur[cur.axis] = mid - cur.dir * 4
      }
      cur.mesh.position[cur.axis] = cur[cur.axis]
    }
    blocks.forEach((b) => {
      if (!b.pop) return
      b.pop = Math.max(0, b.pop - dt * 5)
      b.mesh.scale.set(1 + b.pop * 0.06, 1 - b.pop * 0.2, 1 + b.pop * 0.06)
    })
    scraps = scraps.filter((s) => {
      s.vy -= 16 * dt
      s.mesh.position.x += s.vx * 2 * dt
      s.mesh.position.z += s.vz * 2 * dt
      s.mesh.position.y += s.vy * dt
      s.mesh.rotation.z -= s.vx * 2.4 * dt
      s.mesh.rotation.x += s.vz * 2.4 * dt
      if (s.mesh.position.y > camY - 14) return true
      drop(s)
      return false
    })
    camY += (Math.max(0, blocks.length - 3) * H - camY) * Math.min(1, dt * 4)
    camera.position.set(8.5, camY + 8.6, 10.5)
    camera.lookAt(0, camY + 0.7, 0)
    key.position.set(-3.5, camY + 9, 6)
    key.target.position.set(0, camY, 0)
    renderer.render(scene, camera)
  })

  // A small ready-made tower so the stage is never empty before the first tap.
  reset()
  for (let i = 1; i < 5; i++) blocks.push(make({ x: i % 2 ? 0.12 * i : 0, z: i % 2 ? 0 : -0.1 * i, w: SIZE - i * 0.22, d: SIZE - i * 0.2, y: H / 2 + i * H }, i))

  return {
    tap,
    dispose() {
      stopFit()
      stopRun()
      renderer.dispose()
    },
  }
}
