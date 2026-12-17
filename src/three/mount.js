// Used on the game pages: turns <canvas data-toy="slug"> into a live toy.
import { createStage, has3d } from './stage.js'

document.querySelectorAll('canvas[data-toy]').forEach((c) => {
  try {
    if (!has3d()) throw new Error('no WebGL')
    const s = createStage(c, { slugs: [c.dataset.toy] })
    s.poke()
  } catch {
    const img = new Image()
    img.src = c.dataset.cover
    img.alt = ''
    img.className = 'toy-cover'
    c.replaceWith(img)
  }
})
