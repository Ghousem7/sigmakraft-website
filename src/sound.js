// Tiny made-up sounds, no audio files. Off until the visitor turns them on.
let ctx = null
let on = false

export const setSound = (v) => {
  on = v
  if (v) {
    ctx ||= new AudioContext()
    ctx.resume()
  }
}

const tone = (from, to, len, type = 'sine', vol = 0.12, wait = 0) => {
  if (!on || !ctx) return
  const t = ctx.currentTime + wait
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.setValueAtTime(from, t)
  o.frequency.exponentialRampToValueAtTime(to, t + len)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + len)
  o.connect(g).connect(ctx.destination)
  o.start(t)
  o.stop(t + len)
}

export const sfx = {
  coin: () => {
    tone(990, 990, 0.08, 'triangle')
    tone(1320, 1320, 0.22, 'triangle', 0.12, 0.07)
  },
  jump: () => tone(260, 620, 0.2, 'triangle'),
  poke: () => tone(520, 180, 0.22, 'sine', 0.2),
  smash: () => {
    tone(170, 45, 0.35, 'sawtooth', 0.14)
    tone(90, 40, 0.4, 'square', 0.08)
  },
  quest: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.2, 'triangle', 0.1, i * 0.09)),
}
