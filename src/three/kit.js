// Small building kit for the toys: every shape here is shiny vinyl plastic.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export { THREE }
export const V = (x, y, z) => new THREE.Vector3(x, y, z)
const mats = new Map()

export function mat(color, o = {}) {
  const key = color + JSON.stringify(o)
  if (!mats.has(key)) mats.set(key, new (o.clearcoat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ color, roughness: 0.27, ...o }))
  return mats.get(key)
}

export function add(parent, geo, material, [x, y, z] = [0, 0, 0], scale = 1, [rx, ry, rz] = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geo, typeof material === 'string' ? mat(material) : material)
  mesh.position.set(x, y, z)
  mesh.rotation.set(rx, ry, rz)
  if (Array.isArray(scale)) mesh.scale.set(...scale)
  else mesh.scale.setScalar(scale)
  mesh.castShadow = mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

const SPHERE = new THREE.SphereGeometry(1, 32, 20)
export const ball = (p, r, c, pos, s = [1, 1, 1], rot) => add(p, SPHERE, c, pos, s.map((k) => k * r), rot)
export const cyl = (p, r1, r2, h, c, pos, rot, seg = 36) => add(p, new THREE.CylinderGeometry(r1, r2, h, seg), c, pos, 1, rot)
export const box = (p, w, h, d, c, pos, rot, r = 0.08) => add(p, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), c, pos, 1, rot)
export const ring = (p, R, r, c, pos, rot, arc = Math.PI * 2) => add(p, new THREE.TorusGeometry(R, r, 12, 48, arc), c, pos, 1, rot)
export const tube = (p, pts, r, c, closed = false, seg = 90) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((q) => V(...q)), closed)
  const mesh = add(p, new THREE.TubeGeometry(curve, seg, r, 20, closed), c)
  if (!closed) [pts[0], pts.at(-1)].forEach((q) => ball(p, r, c, q))
  return mesh
}
export const group = (p, pos = [0, 0, 0], rot = [0, 0, 0]) => {
  const g = new THREE.Group()
  g.position.set(...pos)
  g.rotation.set(...rot)
  p.add(g)
  return g
}

const INK = '#1a1636'
// An eye that looks at the cursor. Faces +z.
export function eye(p, r, pos, rot) {
  const g = group(p, pos, rot)
  ball(g, r, '#ffffff', [0, 0, 0], [1, 1.08, 0.5])
  const look = group(g)
  ball(look, r * 0.56, INK, [0, 0, r * 0.36], [1, 1.1, 0.4])
  ball(look, r * 0.19, mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.6 }), [r * 0.2, r * 0.24, r * 0.57], [1, 1, 0.5])
  g.userData = { look, r }
  return g
}
export const eyes = (p, r, gap, pos, tilt = 0) => [-1, 1].map((s) => eye(p, r, [pos[0] + s * gap, pos[1], pos[2]], [0, s * tilt, 0]))
export const smile = (p, w, pos, rot = [0, 0, 0], r = 0.035) => ring(p, w, r, INK, pos, [rot[0], rot[1], Math.PI + rot[2]], Math.PI)
export const mouth = (p, r, pos, rot) => {
  const g = group(p, pos, rot)
  ball(g, r, '#7a1237', [0, 0, 0], [1, 0.8, 0.3])
  ball(g, r * 0.6, '#ff7a90', [0, -r * 0.34, r * 0.1], [1, 0.6, 0.3])
  return g
}
export const brow = (p, w, pos, tilt) => box(p, w, 0.1, 0.1, INK, pos, [0, 0, tilt], 0.05)
export const blush = (p, r, pos) => ball(p, r, '#ff8fa3', pos, [1, 0.7, 0.25])
export const crown = (p, r, pos, rot) => {
  const g = group(p, pos, rot)
  const gold = mat('#ffc21a', { metalness: 0.35, roughness: 0.25 })
  add(g, new THREE.CylinderGeometry(r * 1.12, r, r * 0.8, 30, 1, true), mat('#ffc21a', { metalness: 0.35, roughness: 0.25, side: THREE.DoubleSide }))
  ring(g, r, r * 0.12, gold, [0, -r * 0.4, 0], [Math.PI / 2, 0, 0])
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3
    cyl(g, 0.01, r * 0.42, r * 0.8, gold, [Math.cos(a) * r * 0.98, r * 0.62, Math.sin(a) * r * 0.98], [0, 0, 0], 14)
    ball(g, r * 0.17, gold, [Math.cos(a) * r * 0.98, r * 1.08, Math.sin(a) * r * 0.98])
  }
  return g
}
export const gem = (p, r, c, pos, rot = [0.3, 0.5, 0]) =>
  add(p, new THREE.OctahedronGeometry(r, 0), mat(c, { roughness: 0.08, clearcoat: 1, flatShading: true, emissive: c, emissiveIntensity: 0.18 }), pos, [1, 1.25, 1], rot)

export function stripes(a, b, n = 7) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = a
  g.fillRect(0, 0, 256, 256)
  g.fillStyle = b
  const h = 256 / n
  for (let i = -n; i < n * 2; i++) {
    g.beginPath()
    g.moveTo(0, i * h)
    g.lineTo(256, (i + 1) * h)
    g.lineTo(256, (i + 1.5) * h)
    g.lineTo(0, (i + 0.5) * h)
    g.fill()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}
