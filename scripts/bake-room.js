// Makes src/three/room.bin. Only needed again after an update of three.js.
// Bundle for the browser (npx rolldown scripts/bake-room.js -o x.js), run it in
// a page, and save the base64 text from window.room as the file.
import { WebGLRenderer, PMREMGenerator } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const renderer = new WebGLRenderer()
const pm = new PMREMGenerator(renderer)
pm._setSize = () => (pm._cubeSize = 64)
const target = pm.fromScene(new RoomEnvironment(), 0.04)
const gl = renderer.getContext()
gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer())
const hi = []
const lo = []
target.texture.mipmaps.forEach(({ width }, lod) => {
  for (let face = 0; face < 6; face++) {
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + face, renderer.properties.get(target.texture).__webglTexture, lod)
    const px = new Uint16Array(width * width * 4)
    gl.readPixels(0, 0, width, width, gl.RGBA, gl.HALF_FLOAT, px)
    for (let i = 0; i < px.length; i++) {
      if (i % 4 === 3) continue
      const v = Math.min(0x7bff, px[i] + 2) & 0xfffc // the last two bits are noise
      hi.push(v >> 8)
      lo.push(v & 255)
    }
  }
})
const zip = new Response(new Blob([new Uint8Array([...hi, ...lo])]).stream().pipeThrough(new CompressionStream('gzip')))
zip.arrayBuffer().then((b) => {
  window.room = btoa(Array.from(new Uint8Array(b), (c) => String.fromCharCode(c)).join(''))
  window.info = { mips: target.texture.mipmaps.length, max: Math.max(...hi), error: gl.getError(), bytes: b.byteLength }
})
