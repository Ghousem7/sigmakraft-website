import { useCallback, useEffect, useRef, useState } from 'react'

const W = 300
const H = 440
const BLOCK_H = 26
const BASE_W = 150
const PERFECT = 5
const BEST_KEY = 'sigmakraft-stack-best'

const colorFor = (i) => `hsl(${(205 + i * 26) % 360} 95% 62%)`

function newGame() {
  return {
    blocks: [{ x: (W - BASE_W) / 2, w: BASE_W }],
    current: { x: 0, w: BASE_W, dir: 1 },
    speed: 150,
    score: 0,
    flash: 0,
  }
}

export default function StackGame({ onStart, onOver }) {
  const cb = useRef({})
  cb.current = { onStart, onOver }
  const canvasRef = useRef(null)
  const game = useRef(newGame())
  const phaseRef = useRef('idle')
  const [phase, setPhase] = useState('idle')
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)

  useEffect(() => {
    const saved = Number(window.localStorage.getItem(BEST_KEY))
    if (saved > 0) setBest(saved)
  }, [])

  const setGamePhase = (p) => {
    phaseRef.current = p
    setPhase(p)
  }

  const drop = useCallback(() => {
    if (phaseRef.current !== 'playing') {
      game.current = newGame()
      setScore(0)
      setGamePhase('playing')
      cb.current.onStart?.()
      return
    }
    const g = game.current
    const top = g.blocks[g.blocks.length - 1]
    const cur = g.current
    const offset = cur.x - top.x
    let x = cur.x
    let w = cur.w

    if (Math.abs(offset) <= PERFECT) {
      x = top.x
      g.flash = 1
    } else {
      const left = Math.max(cur.x, top.x)
      const right = Math.min(cur.x + cur.w, top.x + top.w)
      w = right - left
      x = left
    }

    if (w <= 4) {
      setGamePhase('over')
      cb.current.onOver?.(g.score)
      setBest((b) => {
        const next = Math.max(b, g.score)
        window.localStorage.setItem(BEST_KEY, String(next))
        return next
      })
      return
    }

    g.blocks.push({ x, w })
    g.score += 1
    g.speed = Math.min(150 + g.score * 9, 420)
    const fromLeft = g.score % 2 === 0
    g.current = { x: fromLeft ? -w : W, w, dir: fromLeft ? 1 : -1 }
    setScore(g.score)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    let raf
    let last = performance.now()

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const g = game.current

      if (phaseRef.current === 'playing') {
        const c = g.current
        c.x += c.dir * g.speed * dt
        if (c.x + c.w >= W) {
          c.x = W - c.w
          c.dir = -1
        } else if (c.x <= 0) {
          c.x = 0
          c.dir = 1
        }
      }
      g.flash = Math.max(0, g.flash - dt * 2.5)

      ctx.clearRect(0, 0, W, H)
      const visible = 9
      const count = g.blocks.length
      const shift = Math.max(0, count - visible)

      g.blocks.forEach((b, i) => {
        const row = i - shift
        if (row < -1) return
        const y = H - (row + 1) * BLOCK_H
        ctx.fillStyle = colorFor(i)
        ctx.fillRect(b.x, y, b.w, BLOCK_H - 3)
        ctx.fillStyle = 'rgba(255,255,255,0.18)'
        ctx.fillRect(b.x, y, b.w, 4)
      })

      if (phaseRef.current === 'playing') {
        const y = H - (count - shift + 1) * BLOCK_H
        ctx.fillStyle = colorFor(count)
        ctx.shadowColor = colorFor(count)
        ctx.shadowBlur = 18
        ctx.fillRect(g.current.x, y, g.current.w, BLOCK_H - 3)
        ctx.shadowBlur = 0
      }

      if (g.flash > 0) {
        ctx.fillStyle = `rgba(255,198,41,${g.flash * 0.25})`
        ctx.fillRect(0, 0, W, H)
      }

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="mx-auto w-full max-w-[332px]">
      <div className="panel p-4">
        <div className="mb-3 flex items-center justify-between px-1 font-display text-sm font-bold uppercase ">
          <span className="text-white/60">
            Score <span className="ml-1 text-xl text-sun">{score}</span>
          </span>
          <span className="text-white/60">
            Best <span className="ml-1 text-xl text-white">{best}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={drop}
          aria-label={phase === 'playing' ? 'Drop the block' : 'Start the stack demo'}
          className="relative block w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-line bg-night focus:outline-none focus-visible:ring-4 focus-visible:ring-sun/60"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
          {phase !== 'playing' && (
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-night/80 px-6 text-center">
              {phase === 'over' && (
                <span className="font-display text-xl font-extrabold text-pink">Game over</span>
              )}
              <span className="font-display text-3xl font-extrabold text-white">
                {phase === 'over' ? `You stacked ${score}` : 'Bonus Stage'}
              </span>
              <span className="rounded-xl bg-sun px-5 py-2.5 font-display text-base font-extrabold text-night shadow-[0_4px_0_#b98300]">
                {phase === 'over' ? 'Play again' : 'Tap to play'}
              </span>
              <span className="text-sm text-white/60">Tap, click or press Space to drop each block</span>
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
