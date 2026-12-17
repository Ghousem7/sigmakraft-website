// The soft studio light on the plastic. Working it out takes a visitor's device
// seconds, so it was done once and saved in room.bin (scripts/bake-room.js).
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { THREE } from './kit.js'
import url from './room.bin?url'

export const ROOM_SIZE = 64

// An empty target of the kind the generator fills, plus its raw texture.
export function emptyRoom(renderer) {
  const pm = new THREE.PMREMGenerator(renderer)
  pm._cubeSize = ROOM_SIZE
  const target = pm._allocateTarget()
  pm.dispose()
  renderer.initRenderTarget(target)
  return { target, texture: renderer.properties.get(target.texture).__webglTexture }
}

async function saved(renderer) {
  const file = await fetch(url)
  if (!file.ok) throw new Error('room.bin')
  const bytes = new Uint8Array(await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  const half = bytes.length / 2
  const { target, texture } = emptyRoom(renderer)
  const mips = target.texture.mipmaps
  if (!texture || half !== mips.reduce((a, m) => a + m.width * m.width * 18, 0)) throw new Error('room size')
  const gl = renderer.getContext()
  gl.bindTexture(gl.TEXTURE_CUBE_MAP, texture)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4)
  let at = 0
  mips.forEach(({ width }, lod) => {
    for (let face = 0; face < 6; face++) {
      const px = new Uint16Array(width * width * 4).fill(0x3c00)
      for (let i = 0; i < px.length; i += 4) for (let c = 0; c < 3; c++, at++) px[i + c] = (bytes[at] << 8) | bytes[half + at]
      gl.texSubImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + face, lod, 0, 0, width, width, gl.RGBA, gl.HALF_FLOAT, px)
    }
  })
  renderer.resetState()
  return target.texture
}

export async function roomLight(renderer) {
  try {
    return await saved(renderer)
  } catch {
    const pm = new THREE.PMREMGenerator(renderer)
    const { texture } = pm.fromScene(new RoomEnvironment(), 0.04)
    pm.dispose()
    return texture
  }
}
