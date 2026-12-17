// Used on the game pages: turns <canvas data-toy="slug"> into a live toy.
import { createStage } from './stage.js'

document.querySelectorAll('canvas[data-toy]').forEach((c) => {
  createStage(c, c.dataset.toy).catch(() => {
    const img = new Image()
    img.src = c.dataset.cover
    img.alt = ''
    img.className = 'toy-cover'
    c.replaceWith(img)
  })
})
