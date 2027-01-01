import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronsUp, Coins, Play, Trophy, Volume2, VolumeX, X } from 'lucide-react'
import StackGame from './StackGame.jsx'
import { COMPANY, SOCIAL, show, fullAddress } from './company.js'
import { ABOUT_TEXT, FAQ } from './content.js'
import { APPS, COMING, PLATFORMS, ROBLOX_GAMES, WEB_GAMES } from './games.js'
import { COLORS } from './palette.js'
import { setSound, sfx } from './sound.js'
import { QUESTS, QUEST_COINS, usePlayer } from './player.js'

// The stops on the road, in driving order. `word` is what the 3D letters say.
const STOPS = [
  { slug: 'sigmakraft', id: 'top', word: 'SigmaKraft', label: 'Start' },
  ...WEB_GAMES.map((g, i) => ({ slug: g.slug, id: i ? g.slug : 'games', word: g.name, label: g.name, game: g })),
  ...ROBLOX_GAMES.map((g, i) => ({ slug: g.slug, id: i ? g.slug : 'roblox', word: g.name, label: g.name, game: g })),
  ...APPS.map((g, i) => ({ slug: g.slug, id: i ? g.slug : 'android', word: g.short, label: g.short, game: g })),
  { slug: 'platforms', id: 'platforms', word: 'Play here', label: 'Where to play' },
  { slug: 'soon', id: 'soon', word: 'Next up', label: 'More for Android' },
  { slug: 'studio', id: 'about', word: 'The studio', label: 'The studio' },
  { slug: 'bonus', id: 'bonus', word: 'Bonus game', label: 'Bonus game' },
  { slug: 'faq', id: 'faq', word: 'Questions', label: 'Questions' },
  { slug: 'hq', id: 'hq', word: 'Finish!', label: 'Contact' },
].map((s) => ({ ...s, ...COLORS[s.slug] }))
const LAST = STOPS.length - 1
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const at = (id) => STOPS.findIndex((s) => s.id === id)

const RULES = [
  ['Easy to start.', 'One button, one finger, one idea.'],
  ['Free, paid for by ads.', 'Reward videos are always your choice.'],
  ['No sign-up in the browser.', 'Your progress stays on your device.'],
  ['Our own ideas.', 'We do not build games for clients.'],
]

/* ---------- Cards ---------- */
function Start({ go }) {
  return (
    <>
      <h1 className="card-title">
        <span className="mb-2 block font-sans text-lg font-bold leading-tight">SigmaKraft Studios</span> Drive through our games
      </h1>
      <p className="extra mt-3 text-lg leading-snug">
        We are a game studio in India, and our free games live along this road. Grab coins, smash walls, poke
        the toys, and play the ones you like.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => go(1)} className="btn btn-ink">
          <Play className="h-5 w-5 fill-current" aria-hidden="true" /> Start driving
        </button>
        <a href="/games/" className="link mr-4">See all games</a>{' '}
        <a href="/testers/" className="link extra">Test our Android games</a>
      </div>
      <p className="mt-4 leading-snug">
        Live on <a href="#platforms" onClick={(e) => { e.preventDefault(); go(at('platforms')) }} className="link">GamePix, Roblox and Google Play</a>
      </p>
      <p className="extra mt-4 font-semibold">
        <span className="hidden md:inline">Scroll or hold the arrow keys to drive. Space jumps.</span>
        <span className="md:hidden">Swipe up to drive. Tap the car to jump.</span>
      </p>
    </>
  )
}

function Game({ g, active, onPlay }) {
  const video = useRef(null)
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (!active) return v.pause()
    // Wait until the car has parked: starting a video mid-drive costs frames.
    const t = setTimeout(() => {
      if (window.innerWidth < 768) return
      if (!v.src) v.src = g.img('gameplay.mp4')
      v.play().catch(() => {})
    }, 900)
    return () => clearTimeout(t)
  }, [active, g])
  return (
    <>
      {g.app ? (
        <img src={g.img('card.jpg')} alt={`${g.name}, a ${g.kind}`} width="640" height="360" className="card-media" />
      ) : (
        <video ref={video} muted loop playsInline preload="none" poster={g.img('card.jpg')} aria-label={`${g.name} gameplay`} className="card-media" />
      )}
      <h2 className="card-title md:mt-4"><a href={g.page}>{g.name}</a></h2>
      <p className="mt-2 text-lg leading-snug">{g.tagline}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={g.play} target="_blank" rel="noopener" onClick={onPlay} className="btn btn-ink" aria-label={g.app ? `Get ${g.name} on Google Play` : `Play ${g.name} on ${g.only ? 'Roblox' : 'GamePix'}`}>
          <Play className="h-5 w-5 fill-current" aria-hidden="true" /> {g.app ? 'Google Play' : g.only ? 'Play on Roblox' : 'Play free'}
        </a>
        {g.roblox && !g.only && <a href={g.roblox} target="_blank" rel="noopener" className="link" aria-label={`Play ${g.name} on Roblox`}>On Roblox</a>}
        <a href={g.page} className="link" aria-label={`How to play ${g.name}`}>How to play</a>
      </div>
    </>
  )
}

function Platforms() {
  return (
    <>
      <h2 className="card-title">Three places to play</h2>
      <ul className="mt-3">
        {PLATFORMS.map((p) => (
          <li key={p.id} className="border-t-2 border-ink/20 py-2.5 leading-snug first:border-0">
            <a href={`/games/#${p.id}`} className="flex items-baseline justify-between gap-4">
              <strong className="font-display text-2xl font-normal leading-none">{p.name}</strong>
              <span className="link whitespace-nowrap">{p.games.length} games</span>
            </a>
            <p className="extra mt-1">{p.how}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

function Soon() {
  return (
    <>
      <h2 className="card-title">Next for Android</h2>
      {COMING.map((g) => (
        <p key={g.slug} className="mt-4 text-lg leading-snug">
          <strong className="font-display text-xl font-normal">{g.name}</strong>
          <br />
          {g.tagline}
          <br />
          {g.play ? <a href={g.play} target="_blank" rel="noopener" className="link">Get it on Google Play</a> : 'In testing now, on Google Play next.'}
        </p>
      ))}
    </>
  )
}

function Studio() {
  return (
    <>
      <h2 className="card-title">A small studio with big eyes</h2>
      <p className="mt-3 leading-relaxed">{ABOUT_TEXT}</p>
      <ul className="mt-4 space-y-2">
        {RULES.map(([t, d]) => (
          <li key={t} className="leading-snug">
            <strong>{t}</strong> {d}
          </li>
        ))}
      </ul>
    </>
  )
}

function Bonus({ open }) {
  return (
    <>
      <h2 className="card-title">How high can you stack?</h2>
      <p className="mt-3 text-lg leading-snug">
        A small game made just for this website. Drop each block on the tower. What hangs over the edge falls off, and
        every block you land is a coin.
      </p>
      <button type="button" onClick={open} className="btn btn-ink mt-5">
        <Play className="h-5 w-5 fill-current" aria-hidden="true" /> Play it here
      </button>
      <p className="mt-4">Coins on this website are only for fun and have no real value.</p>
    </>
  )
}

function Faq() {
  return (
    <>
      <h2 className="card-title">Players ask</h2>
      <div className="mt-3">
        {FAQ.map(({ q, a }) => (
          <details key={q} name="faq" className="border-t-2 border-ink/20">
            <summary className="flex items-center justify-between gap-4 py-2.5 font-bold leading-snug">
              {q}
              <span className="plus font-display text-2xl leading-none" aria-hidden="true">+</span>
            </summary>
            <p className="pb-4 leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </>
  )
}

function Hq({ onLegal, go }) {
  const rows = [
    ['Registered name', show(COMPANY.legalName)],
    ['Business type', show(COMPANY.businessType)],
    ['Founder', show(COMPANY.ownerName)],
    ['Founded', show(COMPANY.founded)],
    ['Address', fullAddress()],
    ['Phone', show(COMPANY.phone)],
    ['Udyam registration', show(COMPANY.udyamNumber)],
  ].filter(([, v]) => v)
  return (
    <>
      <h2 className="card-title" id="contact">Found a bug? Got an idea?</h2>
      <p className="mt-3 text-lg">We read every mail.</p>
      <a href={`mailto:${COMPANY.email}`} className="link mt-2 inline-block break-all text-base min-[360px]:text-lg">{COMPANY.email}</a>
      <p className="extra mt-4 leading-relaxed">
        {COMPANY.brand}, {COMPANY.country}. We create and publish our own games for web browsers, Android and Roblox.
      </p>
      {rows.map(([k, v]) => (
        <p key={k} className="mt-1"><strong>{k}:</strong> {v}</p>
      ))}
      <button type="button" onClick={() => go(0)} className="btn btn-ink mt-5">Drive again</button>
      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
        <a href="/games/" className="link">All games</a>
        <a href="/about/" className="link">About us</a>
        <a href="/testers/" className="link">Test our Android games</a>
        <a href="/legal/privacy-policy.html" onClick={onLegal} className="link">Privacy Policy</a>
        <a href="/legal/terms-and-conditions.html" onClick={onLegal} className="link">Terms &amp; Conditions</a>
      </p>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        {SOCIAL.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener" className="link">{name}</a>)}
      </p>
      <p className="mt-3 text-sm">© {new Date().getFullYear()} {show(COMPANY.legalName, COMPANY.brand)}. All rights reserved.</p>
    </>
  )
}

/* ---------- Game screen furniture ---------- */
function Hud({ game, go, sound, toggleSound, openQuests }) {
  const done = QUESTS.filter((q) => game.player.done[q.id]).length
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-2 p-3 sm:p-5">
      <a href="#top" onClick={(e) => { e.preventDefault(); go(0) }} className="hud !py-1 !pl-1" aria-label="SigmaKraft Studios, back to the start">
        <img src="/logo.jpeg" alt="" width="40" height="40" className="h-10 w-10 shrink-0 rounded-full object-cover" />
        <span className="hidden sm:inline">SigmaKraft</span>
      </a>
      <nav aria-label="Main" className="hidden gap-2 lg:flex">
        {[['Games', 'games'], ['Roblox', 'roblox'], ['Android', 'android'], ['Platforms', 'platforms'], ['Studio', 'about'], ['Contact', 'hq']].map(([t, id]) => (
          <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(at(id)) }} className="hud hover:bg-sun">{t}</a>
        ))}
      </nav>
      <div className="flex gap-2">
        <span className="hud !bg-sun" aria-label={`${game.player.coins} coins`}>
          <Coins className="h-5 w-5" aria-hidden="true" />
          <span key={game.player.coins} className="bump">{game.player.coins}</span>
        </span>
        <button type="button" onClick={openQuests} className="hud hover:bg-mint" aria-label={`Quests, ${done} of ${QUESTS.length} done`}>
          <Trophy className="h-5 w-5" aria-hidden="true" /> {done}/{QUESTS.length}
        </button>
        <button type="button" onClick={toggleSound} className="hud !px-3 hover:bg-mint" aria-label={sound ? 'Turn sound off' : 'Turn sound on'}>
          {sound ? <Volume2 className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}

function Controls({ stop, go, jump }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between gap-2 p-3 sm:p-5">
      <nav aria-label="Road map" className="pointer-events-auto hidden items-center rounded-full border-[3px] border-ink bg-white px-2 py-1 lg:flex">
        {STOPS.map((s, i) => (
          <button key={s.slug} type="button" onClick={() => go(i)} aria-label={`Drive to ${s.label}`} title={s.label} aria-current={i === stop} className="group grid h-8 w-8 place-items-center">
            <span className={`block rounded-full border-ink transition-all duration-200 group-hover:scale-125 ${i === stop ? 'h-6 w-6 border-[3px]' : 'h-4 w-4 border-2'}`} style={{ background: s.bg }} />
          </button>
        ))}
      </nav>
      <p className="hud stop-count lg:hidden">{stop + 1}/{STOPS.length}</p>
      <div className="pointer-events-auto flex gap-2">
        <button type="button" onClick={() => go(stop - 1)} disabled={stop === 0} aria-label="Previous stop" className="pad"><ArrowLeft strokeWidth={3.2} aria-hidden="true" /></button>
        <button type="button" onClick={jump} aria-label="Jump" className="pad !bg-sun"><ChevronsUp strokeWidth={3.2} aria-hidden="true" /></button>
        <button type="button" onClick={() => go(stop + 1)} disabled={stop === LAST} aria-label="Next stop" className="pad"><ArrowRight strokeWidth={3.2} aria-hidden="true" /></button>
      </div>
    </div>
  )
}

function Dialog({ label, close, children, big }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); close() }}
      onClick={(e) => e.target === ref.current && close()}
      className={`m-auto max-h-[92svh] w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain rounded-[2rem] border-[3px] border-ink p-0 text-ink backdrop:bg-ink/50 ${big ? 'max-w-3xl bg-mint' : 'max-w-md bg-white'}`}
    >
      <div className="relative p-5 sm:p-7">
        <button type="button" onClick={close} aria-label="Close" className="pad absolute right-4 top-4 z-10 !h-11 !w-11"><X strokeWidth={3.2} aria-hidden="true" /></button>
        {children}
      </div>
    </dialog>
  )
}

function QuestLog({ game, close }) {
  const { player, reset, level, rank } = game
  const done = QUESTS.filter((q) => player.done[q.id]).length
  return (
    <Dialog label="Quests" close={close}>
      <p className="font-display text-3xl leading-none">Level {level}</p>
      <p className="mt-1 text-lg">{rank}, {player.xp} XP</p>
      <ul className="mt-4">
        {QUESTS.map((q) => (
          <li key={q.id} className="flex items-center gap-3 border-t-2 border-ink/15 py-2.5">
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-[3px] border-ink ${player.done[q.id] ? 'bg-mint' : ''}`}>
              {player.done[q.id] && <Check className="h-4 w-4" strokeWidth={4} aria-hidden="true" />}
            </span>
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block font-display text-lg">{q.title}</span>
              {q.hint}
            </span>
            <span className="font-display">{player.done[q.id] ? 'Done' : `+${QUEST_COINS}`}</span>
          </li>
        ))}
      </ul>
      {done === QUESTS.length && <p className="mt-2 rounded-2xl bg-sun p-3 text-center font-display text-lg">All done. You are a legend!</p>}
      <button type="button" onClick={reset} className="link mt-3">Reset my progress</button>
    </Dialog>
  )
}

// One stop. It only draws again when it becomes the current stop or stops being it.
const Stop = memo(function Stop({ s, active, flat, last, go, award, openBonus }) {
  const card = s.game ? (
    <Game g={s.game} active={active} onPlay={() => award('play')} />
  ) : (
    {
      top: <Start go={go} />,
      soon: <Soon />,
      about: <Studio />,
      platforms: <Platforms />,
      bonus: <Bonus open={openBonus} />,
      faq: <Faq />,
      hq: <Hq go={go} onLegal={() => award('fineprint')} />,
    }[s.id]
  )
  return (
    <section id={s.id} aria-label={s.label} className={last ? 'h-[100svh]' : 'h-[135svh]'} style={flat ? { background: s.bg } : undefined}>
      <div className="sticky top-0 flex stop-view h-[100svh] items-end justify-center px-3 pb-[5.25rem] md:items-center md:justify-start md:px-[5vw] md:pb-6">
        <div className="card">{card}</div>
      </div>
    </section>
  )
})

/* ---------- The page ---------- */
export default function App() {
  const game = usePlayer()
  const { award, addCoins } = game
  const canvasRef = useRef(null)
  const mainRef = useRef(null)
  const world = useRef(null)
  const run = useRef({ coins: 0, pokes: new Set() })
  const stopRef = useRef(0)
  const [stop, setStop] = useState(0)
  const [mode, setMode] = useState('loading')
  const [panel, setPanel] = useState(null)
  const [sound, setSnd] = useState(false)
  const bar = useRef(null)
  const glide = useRef(null)
  const keys = useRef(0)

  // Rolls the page to a stop. Any touch, wheel or key takes over at once.
  const go = useCallback((i) => {
    const n = Math.max(0, Math.min(LAST, i))
    const to = mainRef.current.children[n].offsetTop
    const from = window.scrollY
    glide.current?.()
    if (Math.abs(n - stopRef.current) > 1 || calm()) return window.scrollTo({ top: to, behavior: 'instant' })
    const time = Math.min(1100, 350 + Math.abs(to - from) * 0.7)
    const t0 = performance.now()
    let raf = requestAnimationFrame(function roll(now) {
      const k = Math.min(1, Math.max(0, (now - t0) / time))
      window.scrollTo({ top: from + (to - from) * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2), behavior: 'instant' })
      raf = requestAnimationFrame(roll)
      if (k === 1) glide.current()
    })
    glide.current = () => {
      cancelAnimationFrame(raf)
      glide.current = null
    }
  }, [])
  const jump = useCallback(() => {
    if (world.current?.jump()) sfx.jump()
  }, [])

  // Scroll position -> place on the road. Each section holds still for a while
  // at its own stop, then the rest of its height is the drive to the next one.
  useEffect(() => {
    const sections = [...mainRef.current.children]
    const cards = sections.map((s) => s.querySelector('.card'))
    let before = window.scrollY
    let forward = true
    let idle = 0
    let held = false
    // Never leave anyone standing on the empty road between two stops.
    const settle = () => {
      if (glide.current || held || keys.current) return
      const y = window.scrollY
      const i = sections.findLastIndex((s) => s.offsetTop <= y + 1)
      if (i < 0 || i === LAST) return
      const drive = window.innerHeight
      const t = (y - sections[i].offsetTop - (sections[i].offsetHeight - drive)) / drive
      if (t > 0.01) go(t > (forward ? 0.12 : 0.88) ? i + 1 : i)
    }
    const later = () => {
      clearTimeout(idle)
      idle = setTimeout(settle, 260)
    }
    const take = () => glide.current?.()
    const press = () => {
      take()
      held = true
    }
    const release = () => {
      held = false
      later()
    }
    const scrolled = () => {
      const y = window.scrollY
      if (y !== before) forward = y > before
      before = y
      read()
      later()
    }
    const read = () => {
      const y = window.scrollY
      let i = sections.findLastIndex((s) => s.offsetTop <= y + 1)
      if (i < 0) i = 0
      const s = sections[i]
      const drive = window.innerHeight
      const hold = s.offsetHeight - drive
      const t = i === LAST ? 0 : Math.max(0, Math.min(1, (y - s.offsetTop - hold) / drive))
      const p = i + t * t * (3 - 2 * t)
      world.current?.setProgress(p)
      cards.forEach((c, k) => {
        const v = Math.max(0, 1 - Math.abs(p - k) * 2.6)
        if (c.was === v) return
        c.was = v
        c.style.opacity = v
        c.style.pointerEvents = v > 0.5 ? 'auto' : 'none'
      })
      const near = Math.round(p)
      if (near !== stopRef.current) {
        stopRef.current = near
        setStop(near)
        if (near === 1) award('start')
        if (near === LAST) award('finish')
      }
    }
    read()
    window.addEventListener('scroll', scrolled, { passive: true })
    window.addEventListener('wheel', take, { passive: true })
    window.addEventListener('touchstart', press, { passive: true })
    window.addEventListener('touchend', release, { passive: true })
    window.addEventListener('touchcancel', release, { passive: true })
    window.addEventListener('resize', read)
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })

    let gone = false
    import('./three/world.js')
      .then(async (m) => {
        const w = await m.createWorld(canvasRef.current, {
          stops: STOPS,
          onProgress: (v) => bar.current && (bar.current.style.transform = `scaleX(${v})`),
          onLost: (lost) => setMode(lost ? 'flat' : 'ready'),
          onCoin() {
            sfx.coin()
            addCoins(1)
            run.current.coins += 1
            if (run.current.coins >= 30) award('coins')
          },
          onSmash() {
            sfx.smash()
            award('smash')
          },
          onPoke(i) {
            sfx.poke()
            run.current.pokes.add(i)
            if (run.current.pokes.size >= 5) award('poke')
          },
        })
        if (gone) return w.dispose()
        world.current = w
        read()
        setMode('ready')
      })
      .catch(() => !gone && setMode('flat'))
    return () => {
      gone = true
      clearTimeout(idle)
      window.removeEventListener('scroll', scrolled)
      window.removeEventListener('wheel', take)
      window.removeEventListener('touchstart', press)
      window.removeEventListener('touchend', release)
      window.removeEventListener('touchcancel', release)
      window.removeEventListener('resize', read)
      world.current?.dispose()
      world.current = null
    }
  }, [award, addCoins, go])

  // Arrow keys drive while held, Space jumps.
  useEffect(() => {
    if (panel) return
    let dir = 0
    let raf = 0
    let last = 0
    const roll = (now) => {
      if (!dir) return (raf = 0)
      window.scrollBy({ top: dir * Math.min(50, now - last) * 1.5, behavior: 'instant' })
      last = now
      raf = requestAnimationFrame(roll)
    }
    const down = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const d = { ArrowRight: 1, d: 1, ArrowLeft: -1, a: -1 }[e.key]
      if (d) {
        glide.current?.()
        dir = keys.current = d
        if (!raf) {
          last = performance.now()
          raf = requestAnimationFrame(roll)
        }
        e.preventDefault()
      } else if (e.key === ' ' && !e.target.closest('button, a, summary, video')) {
        e.preventDefault()
        if (!e.repeat) jump()
      }
    }
    const up = () => {
      if (!dir) return
      dir = keys.current = 0
      window.dispatchEvent(new Event('scroll')) // park at the nearest stop
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', up)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', up)
    }
  }, [jump, panel])

  // Two 3D scenes at once would make both of them stutter.
  useEffect(() => {
    world.current?.pause(panel === 'bonus')
  }, [panel])

  const openBonus = useCallback(() => setPanel('bonus'), [])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className={`fixed inset-0 h-[100lvh] w-full touch-pan-y transition-opacity duration-700 ${mode === 'ready' ? '' : 'opacity-0'}`} />
      <Hud
        game={game}
        go={go}
        sound={sound}
        toggleSound={() => {
          setSound(!sound)
          setSnd(!sound)
          if (!sound) sfx.coin()
        }}
        openQuests={() => setPanel('quests')}
      />
      {mode === 'loading' && (
        <div role="status" className="hud fixed left-1/2 top-[28svh] -translate-x-1/2 flex-col !gap-2 !rounded-3xl !px-6 !py-4 md:left-[70%] md:top-[45%]">
          Loading the toys
          <span className="block h-3 w-40 overflow-hidden rounded-full bg-ink/15"><span ref={bar} className="block h-full origin-left rounded-full bg-sky transition-transform duration-200" style={{ transform: 'scaleX(0)' }} /></span>
        </div>
      )}
      <main ref={mainRef} className="pointer-events-none relative">
        {STOPS.map((s, i) => (
          <Stop key={s.slug} s={s} active={i === stop && !panel} flat={mode === 'flat'} last={i === LAST} go={go} award={award} openBonus={openBonus} />
        ))}
      </main>
      <Controls stop={stop} go={go} jump={jump} />
      {panel === 'quests' && <QuestLog game={game} close={() => setPanel(null)} />}
      {panel === 'bonus' && (
        <Dialog label="Bonus game" close={() => setPanel(null)} big>
          <StackGame
            onStart={() => award('bonus')}
            onOver={(score) => {
              addCoins(score)
              if (score >= 5) award('stacker')
            }}
          />
        </Dialog>
      )}
      {game.toast && (
        <div key={game.toast.key} role="status" className="pointer-events-none fixed left-1/2 top-40 z-50 md:bottom-24 md:top-auto flex w-max max-w-[calc(100vw-1.5rem)] animate-pop items-center gap-3 rounded-full border-[3px] border-ink bg-white px-6 py-3 font-display text-lg leading-tight">
          <Trophy className="h-6 w-6 shrink-0" aria-hidden="true" /> {game.toast.title} {game.toast.text}
        </div>
      )}
    </>
  )
}
