import { useEffect, useRef, useState } from 'react'

const BEST_KEY = 'sigmakraft-stack-best'

export default function StackGame({ onStart, onOver }) {
  const canvasRef = useRef(null)
  const stack = useRef(null)
  const cb = useRef({})
  const [phase, setPhase] = useState('idle')
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => Number(window.localStorage.getItem(BEST_KEY)) || 0)
  const [broken, setBroken] = useState(false)

  useEffect(() => {
    cb.current = { onStart, onOver }
  })

  useEffect(() => {
    const canvas = canvasRef.current
    let gone = false
    const onState = (p, s) => {
      setPhase(p)
      setScore(s)
      if (p === 'playing' && s === 0) cb.current.onStart?.()
      if (p !== 'over') return
      cb.current.onOver?.(s)
      setBest((b) => {
        const top = Math.max(b, s)
        window.localStorage.setItem(BEST_KEY, String(top))
        return top
      })
    }
    // Load the 3D code only when the visitor gets close to the game.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        import('./three/stack.js')
          .then(async (m) => {
            const s = await m.createStack(canvas, { onState })
            if (gone) s.dispose()
            else stack.current = s
          })
          .catch(() => setBroken(true))
      },
      { rootMargin: '600px' },
    )
    io.observe(canvas)
    return () => {
      gone = true
      io.disconnect()
      stack.current?.dispose()
      stack.current = null
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() => stack.current?.tap()}
      aria-label={phase === 'playing' ? 'Drop the block' : 'Start the stacking game'}
      className="relative block h-[30rem] w-full cursor-pointer select-none touch-manipulation lg:h-[40rem]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <span className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between font-display leading-none">
        <span className="text-7xl sm:text-8xl" role="status">{score}</span>
        <span className="pr-16 pt-2 text-xl">Best {best}</span>
      </span>
      {phase !== 'playing' && (
        <span className="pointer-events-none absolute inset-x-0 bottom-6 text-center">
          <span className="btn btn-ink">
            {broken ? 'This browser cannot show 3D' : phase === 'over' ? `You stacked ${score}. Again?` : 'Tap to play'}
          </span>
        </span>
      )}
    </button>
  )
}
