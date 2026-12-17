// Glues the parts of a toy that never move against each other into single
// meshes, so a toy of 60 parts is drawn in a handful of steps instead of 60.
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { THREE } from './kit.js'

const shared = new Map()

// The colour moves into the mesh itself; everything else that changes the look
// of the plastic decides which pieces may share one material.
function materialFor(m) {
  const key = [m.roughness, m.metalness, m.flatShading, m.side, m.emissiveIntensity * (m.emissive.getHex() ? 1 : 0), m.emissive.getHex()].join()
  if (!shared.has(key)) {
    const c = m.clone()
    c.color.set('#ffffff')
    c.vertexColors = true
    shared.set(key, c)
  }
  return [key, shared.get(key)]
}

function prepare(mesh, matrix) {
  const src = mesh.geometry
  const g = new THREE.BufferGeometry()
  const count = src.attributes.position.count
  g.setAttribute('position', src.attributes.position.clone())
  g.setAttribute('normal', src.attributes.normal.clone())
  const { r, g: gr, b } = mesh.material.color
  const col = new Float32Array(count * 3)
  for (let i = 0; i < col.length; i += 3) {
    col[i] = r
    col[i + 1] = gr
    col[i + 2] = b
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setIndex(src.index ? src.index.clone() : new THREE.BufferAttribute(Uint32Array.from({ length: count }, (_, i) => i), 1))
  return g.applyMatrix4(matrix)
}

const pose = (o) => [...o.position.toArray(), ...o.quaternion.toArray(), ...o.scale.toArray(), o.visible].join()

// play() runs the toy's animation through its whole range; whatever changes
// is left alone. `free` lists parts that something else moves later.
export function bake(root, play, free = []) {
  const all = []
  root.traverse((o) => o !== root && all.push([o, pose(o)]))
  const moving = new Set([root, ...free])
  play(() => all.forEach(([o, p]) => !moving.has(o) && pose(o) !== p && moving.add(o)))

  const piles = new Map()
  const done = []
  root.updateMatrixWorld(true)
  for (const [o] of all) {
    if (!o.isMesh || moving.has(o) || o.isInstancedMesh) continue
    const m = o.material
    if (m.type !== 'MeshStandardMaterial' || m.map || m.transparent || !o.castShadow) continue
    // Walk up to the nearest part that moves; that is what it gets glued to.
    const matrix = new THREE.Matrix4()
    let at = o
    while (!moving.has(at)) {
      at.updateMatrix()
      matrix.premultiply(at.matrix)
      at = at.parent
    }
    const [key, material] = materialFor(m)
    if (!piles.has(at)) piles.set(at, new Map())
    const byMat = piles.get(at)
    if (!byMat.has(key)) byMat.set(key, { material, parts: [] })
    byMat.get(key).parts.push(prepare(o, matrix))
    done.push(o)
  }
  done.forEach((o) => o.removeFromParent())
  // Empty shells go too, and what stands still is not worked out every frame.
  for (const [o] of all.reverse()) {
    if (moving.has(o)) continue
    if (!o.children.length && !o.isMesh && !o.isLight) o.removeFromParent()
    o.updateMatrix()
    o.matrixAutoUpdate = false
  }
  piles.forEach((byMat, parent) =>
    byMat.forEach(({ material, parts }) => {
      const mesh = new THREE.Mesh(mergeGeometries(parts), material)
      mesh.castShadow = mesh.receiveShadow = true
      mesh.matrixAutoUpdate = false
      parent.add(mesh)
    }),
  )
}

// Range of a game toy: some seconds of idling, then one poke from start to end.
export const rehearse = (tick) => (look) => {
  for (let t = 0; t < 6; t += 0.37) {
    tick(t, 0)
    look()
  }
  for (let k = 1; k > 0; k -= 0.09) {
    tick(6 + (1 - k) * 1.5, k)
    look()
  }
  tick(0, 0)
}

// One ready mesh out of a small group, for things that appear many times.
export function single(group) {
  bake(group, () => {})
  return group.children[0]
}
