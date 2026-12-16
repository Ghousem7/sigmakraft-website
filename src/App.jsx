import { useCallback, useEffect, useRef, useState } from 'react'
import { Building2, Check, Clock, Coins, Gamepad2, Gem, HeartHandshake, Mail, MapPin, Phone, Play, ShieldCheck, Star, Trophy, X, Zap } from 'lucide-react'
import StackGame from './StackGame.jsx'
import { COMPANY, show, fullAddress } from './company.js'
import { ABOUT_TEXT, FAQ } from './content.js'
import { APPS, COMING, WEB_GAMES } from './games.js'

const NAV = [
  { label: 'Games', href: '#games', icon: Gamepad2 },
  { label: 'About', href: '#about', icon: HeartHandshake },
  { label: 'Rules', href: '#rules', icon: Star },
  { label: 'Bonus', href: '#bonus', icon: Zap },
  { label: 'HQ', href: '#hq', icon: Building2 },
]

const RULES = [
  { icon: Gem, title: 'Polished visuals', text: 'Clean, beautiful games with a premium feel in every screen and animation.', tone: 'text-sky' },
  { icon: HeartHandshake, title: 'Honest monetization', text: 'Free to play. Ads pay for the games, and reward videos are always your choice.', tone: 'text-pink' },
  { icon: Clock, title: 'Worth your time', text: 'Gameplay with real thought behind it: easy to start, and fun to get better at.', tone: 'text-sun' },
  { icon: ShieldCheck, title: 'Private by design', text: 'No accounts and no servers holding your data. Your progress stays on your device.', tone: 'text-lime' },
]

const LEGAL = [
  { label: 'Privacy Policy', href: '/legal/privacy-policy.html' },
  { label: 'Terms & Conditions', href: '/legal/terms-and-conditions.html' },
]

const QUESTS = [
  { id: 'start', title: 'Press Start', hint: 'Hit the big yellow button' },
  { id: 'play', title: 'Player One', hint: 'Open one of our games' },
  { id: 'about', title: 'Know the Crew', hint: 'Read about our company' },
  { id: 'bonus', title: 'Bonus Round', hint: 'Play the bonus stage once' },
  { id: 'stacker', title: 'Stacker', hint: 'Stack 5 blocks in the bonus stage' },
  { id: 'hq', title: 'Meet the Makers', hint: 'Visit the company HQ' },
  { id: 'fineprint', title: 'Fine Print Hero', hint: 'Open a privacy policy or terms page' },
]

const QUEST_XP = 50
const QUEST_COINS = 25
const RANKS = ['Rookie', 'Player', 'Pro', 'Legend']
const SAVE_KEY = 'sigmakraft-player'

function loadPlayer() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(SAVE_KEY))
    if (saved && typeof saved.xp === 'number') return { xp: saved.xp, coins: saved.coins || 0, done: saved.done || {} }
  } catch {
    // a broken save just means starting fresh
  }
  return { xp: 0, coins: 0, done: {} }
}

function usePlayer() {
  const [player, setPlayer] = useState(loadPlayer)
  const ref = useRef(player)
  const [toast, setToast] = useState(null)

  const commit = useCallback((next) => {
    ref.current = next
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(next))
    setPlayer(next)
  }, [])

  const award = useCallback(
    (id) => {
      const p = ref.current
      if (p.done[id]) return
      const quest = QUESTS.find((q) => q.id === id)
      commit({ xp: p.xp + QUEST_XP, coins: p.coins + QUEST_COINS, done: { ...p.done, [id]: true } })
      setToast({ key: Date.now(), title: quest.title, text: `+${QUEST_XP} XP · +${QUEST_COINS} coins` })
    },
    [commit],
  )

  const addCoins = useCallback(
    (n) => {
      if (n > 0) commit({ ...ref.current, coins: ref.current.coins + n })
    },
    [commit],
  )

  const reset = useCallback(() => commit({ xp: 0, coins: 0, done: {} }), [commit])

  const level = Math.floor(player.xp / 100) + 1
  return { player, award, addCoins, reset, toast, level, rank: RANKS[Math.min(level, RANKS.length) - 1] }
}

function Hud({ game }) {
  const { player, level, rank } = game
  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-night">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="flex shrink-0 items-center gap-3">
          <img src="/logo.jpeg" alt="SigmaKraft Studios logo" width="52" height="52" className="h-[3.25rem] w-[3.25rem] rounded-2xl border-2 border-line object-cover" />
          <span className="hidden font-display text-2xl font-extrabold leading-none sm:block">
            Sigma<span className="text-sun">Kraft</span>
          </span>
        </a>
        <nav className="hidden items-center gap-2 md:flex" aria-label="Main">
          {NAV.map(({ label, href }) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 font-display text-lg font-bold text-white/75 transition hover:bg-card hover:text-sun">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="chip">
            <Trophy className="h-4 w-4 text-sun" aria-hidden="true" />
            <span>Lv {level}</span>
            <span className="hidden text-white/60 sm:inline">{rank}</span>
            <span className="ml-1 hidden h-2 w-14 overflow-hidden rounded-full bg-night sm:block" aria-hidden="true">
              <span className="block h-full rounded-full bg-lime transition-all duration-500" style={{ width: `${player.xp % 100}%` }} />
            </span>
          </div>
          <div className="chip">
            <Coins className="h-4 w-4 text-sun" aria-hidden="true" />
            <span>{player.coins}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

function LevelTag({ n, children }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-1.5 font-display text-base font-extrabold leading-none text-night shadow-[0_4px_0_#b98300]">
      <Star className="h-4 w-4 fill-current" aria-hidden="true" /> Level {n} · {children}
    </p>
  )
}

function Sparkles() {
  const stars = [
    ['8%', '18%', 22, '0s', 'text-sun'],
    ['88%', '12%', 16, '0.6s', 'text-pink'],
    ['48%', '8%', 12, '0.9s', 'text-lime'],
    ['94%', '44%', 12, '0.3s', 'text-grape'],
  ]
  const cube = (s, c, t) => (
    <div className="cube" style={{ '--s': s, '--c': c, '--t': t }}>
      <i /><i /><i /><i /><i /><i />
    </div>
  )
  return (
    <div className="scene3d pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {stars.map(([left, top, size, delay, tone], i) => (
        <Star key={i} className={`absolute animate-twinkle fill-current ${tone}`} style={{ left, top, width: size, height: size, animationDelay: delay }} />
      ))}
      <div className="layer hidden sm:block" style={{ left: '3%', top: '60%', '--d': 34 }}>{cube('84px', '#FF4FA3', '18s')}</div>
      <div className="layer" style={{ left: '44%', top: '78%', '--d': -22 }}>{cube('54px', '#4ADE50', '13s')}</div>
      <div className="layer hidden lg:block" style={{ left: '90%', top: '64%', '--d': 46 }}>{cube('96px', '#9B6BFF', '22s')}</div>
      <div className="layer" style={{ left: '52%', top: '9%', '--d': 28 }}><div className="orb" style={{ '--s': '64px', '--c': '#2EA8FF' }} /></div>
      <div className="layer hidden md:block" style={{ left: '30%', top: '86%', '--d': -40 }}><div className="orb" style={{ '--s': '40px', '--c': '#FF4FA3', '--t': '4.5s' }} /></div>
      <div className="layer" style={{ left: '86%', top: '20%', '--d': -30 }}><div className="coin3d" style={{ '--s': '58px' }}>Σ</div></div>
      <div className="layer hidden sm:block" style={{ left: '38%', top: '3%', '--d': 18 }}><div className="coin3d" style={{ '--s': '38px', '--t': '3.6s' }}>Σ</div></div>
    </div>
  )
}

function use3d() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.rise').forEach((el) => el.classList.add('in'))
      return
    }
    let last = null
    const move = (e) => {
      const doc = document.documentElement
      doc.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
      doc.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
      const el = e.target.closest ? e.target.closest('[data-tilt]') : null
      if (last && last !== el) last.style.transform = ''
      last = el
      if (!el) return
      const r = el.getBoundingClientRect()
      const max = Number(el.dataset.tilt) || 9
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(14px)`
    }
    window.addEventListener('pointermove', move, { passive: true })
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in')
            io.unobserve(en.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.rise').forEach((el) => io.observe(el))
    return () => {
      window.removeEventListener('pointermove', move)
      io.disconnect()
    }
  }, [])
}

function Hero({ game }) {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Sparkles />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-16">
        <div className="text-center lg:text-left">
          <p className="chip !text-base">
            <Gamepad2 className="h-5 w-5 text-sky" aria-hidden="true" /> Independent game company
          </p>
          <h1 className="text3d mt-6 font-display text-[3.5rem] font-extrabold leading-[0.92] sm:text-7xl lg:text-[6rem]">
            Welcome to the <span className="text-sky">Sigma</span>
            <span className="text-sun">Kraft</span> world
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-xl text-white/80 lg:mx-0">
            We make our own games, and {WEB_GAMES.length} of them are ready to play in your browser. Pick one, press play,
            and have fun. Nothing to download.
          </p>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#games" onClick={() => game.award('start')} className="btn btn-sun !px-10 !py-5 !text-2xl">
              <Play className="h-6 w-6 fill-current" aria-hidden="true" /> Press Start
            </a>
            <a href="#bonus" className="btn btn-ghost">
              <Zap className="h-5 w-5 text-sun" aria-hidden="true" /> Bonus stage
            </a>
          </div>
          <p className="mt-7 animate-blink font-display text-lg font-bold text-white/60">{QUESTS.length} quests to complete on this site</p>
        </div>
        <div className="mx-auto w-full max-w-sm animate-float">
          <img
            src="/logo.jpeg"
            alt="SigmaKraft Studios: a smiling blue S wearing a crown and holding a game controller"
            width="420"
            height="420"
            data-tilt="22"
            className="w-full rounded-[2.75rem] border-4 border-line shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8),0_0_90px_rgba(46,168,255,0.45)]"
          />
        </div>
      </div>
    </section>
  )
}

function Games({ game }) {
  const open = () => game.award('play')
  return (
    <section id="games" className="border-y-2 border-line bg-navy/70 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <LevelTag n="1">Our games</LevelTag>
        <h2 className="title text3d mt-5">Pick a game and play</h2>
        <p className="mt-4 max-w-2xl text-lg text-white/75">
          All free, on phone and computer. Play opens the game on GamePix. Our Android apps are further down.
        </p>
        <ul className="mt-10 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {WEB_GAMES.map((g) => (
            <li key={g.slug} className="flex flex-col">
              <a href={g.page} data-tilt="10" className="block overflow-hidden rounded-3xl border-2 border-line hover:border-sun">
                <img src={g.img('card.jpg')} alt={`${g.name}, a ${g.kind}`} width="640" height="360" loading="lazy" className="aspect-video w-full object-cover" />
              </a>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight">
                <a href={g.page} className="hover:text-sun">{g.name}</a>
              </h3>
              <p className="mb-4 mt-1 flex-1 text-white/75">{g.tagline}</p>
              <div className="flex items-center gap-4">
                <a href={g.play} target="_blank" rel="noopener" onClick={open} className="btn btn-sun !px-6 !py-3" aria-label={`Play ${g.name} on GamePix`}>
                  <Play className="h-5 w-5 fill-current" aria-hidden="true" /> Play
                </a>
                <a href={g.page} className="font-display text-lg font-bold text-white/75 hover:text-sun" aria-label={`Video and how to play ${g.name}`}>Watch video</a>
              </div>
            </li>
          ))}
        </ul>
        <h3 id="android" className="mt-16 scroll-mt-24 font-display text-3xl font-extrabold leading-tight sm:text-4xl">On your Android phone</h3>
        <ul className="mt-7 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((g) => (
            <li key={g.slug} className="flex flex-col">
              <a href={g.page} data-tilt="10" className="block overflow-hidden rounded-3xl border-2 border-line hover:border-sun">
                <img src={g.img('card.jpg')} alt={`${g.name}, a ${g.kind}`} width="640" height="360" loading="lazy" className="aspect-video w-full object-cover" />
              </a>
              <h4 className="mt-4 font-display text-2xl font-extrabold leading-tight">
                <a href={g.page} className="hover:text-sun">{g.name}</a>
              </h4>
              <p className="mb-4 mt-1 flex-1 text-white/75">{g.tagline}</p>
              <a href={g.play} target="_blank" rel="noopener" onClick={open} className="btn btn-sun self-start !px-6 !py-3">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" /> Get it on Google Play
              </a>
            </li>
          ))}
          {COMING.map((g) => (
            <li key={g.slug} className="flex flex-col">
              <img src={`/games/${g.slug}/card.jpg`} alt="" width="640" height="360" loading="lazy" className="aspect-video w-full rounded-3xl border-2 border-line object-cover" />
              <h4 className="mt-4 font-display text-2xl font-extrabold leading-tight">{g.name}</h4>
              <p className="mb-4 mt-1 flex-1 text-white/75">{g.tagline}</p>
              <p className="py-2.5 font-display text-lg font-bold text-sky">Coming soon to Google Play</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function useSeen(onSeen) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && onSeen(), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [onSeen])
  return ref
}

const ABOUT = [
  { icon: Gamepad2, tone: 'text-sky', title: 'What we make', text: 'Premium casual games for mobile and the web: easy to pick up, satisfying to master, and polished in every detail.' },
  { icon: HeartHandshake, tone: 'text-pink', title: 'How we play fair', text: 'Our games are free to play, with no account to create. Ads pay for them, and your progress is kept on your own device.' },
  { icon: Zap, tone: 'text-sun', title: 'Where we are going', text: 'We are a young company at the start of our journey, building a growing catalogue of original games under the SigmaKraft name.' },
]

function About({ game }) {
  const { award } = game
  const seen = useCallback(() => award('about'), [award])
  const ref = useSeen(seen)
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <LevelTag n="2">About us</LevelTag>
        <h2 className="title text3d mt-5">We are a game company</h2>
        <p className="mt-4 max-w-3xl text-lg text-white/75">{ABOUT_TEXT}</p>
        <div ref={ref} className="mt-10 grid gap-6 md:grid-cols-3">
          {ABOUT.map(({ icon: Icon, tone, title, text }) => (
            <div key={title} data-tilt="12" className="panel rise p-7 hover:!border-sun">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy">
                <Icon className={`h-9 w-9 ${tone}`} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight">{title}</h3>
              <p className="mt-2 text-lg text-white/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Bonus({ game }) {
  const tips = [
    ['Tap, click or press Space to drop a block', 'text-sky'],
    ['Land it perfectly to keep your full width', 'text-sun'],
    ['Stack 5 blocks to finish the Stacker quest', 'text-pink'],
  ]
  return (
    <section id="bonus" className="border-y-2 border-line bg-navy/70 py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <LevelTag n="4">Bonus stage</LevelTag>
          <h2 className="title text3d mt-5">Stack it. Earn coins.</h2>
          <p className="mt-4 text-lg text-white/75">
            A quick mini-game made just for this website. Tap to drop each block on the tower. Every block you stack
            is worth one coin.
          </p>
          <ul className="mt-7 space-y-3">
            {tips.map(([text, tone]) => (
              <li key={text} className="flex items-center gap-3 text-lg text-white/85">
                <Star className={`h-5 w-5 shrink-0 fill-current ${tone}`} aria-hidden="true" /> {text}
              </li>
            ))}
          </ul>
          <p className="mt-7 text-sm text-white/50">
            Coins and levels here are only for fun on this website. They are saved in your browser and have no real
            value.
          </p>
        </div>
        <StackGame
          onStart={() => game.award('bonus')}
          onOver={(score) => {
            game.addCoins(score)
            if (score >= 5) game.award('stacker')
          }}
        />
      </div>
    </section>
  )
}

function Rules() {
  return (
    <section id="rules" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <LevelTag n="3">House rules</LevelTag>
        <h2 className="title text3d mt-5">How we make games</h2>
        <p className="mt-4 max-w-2xl text-lg text-white/75">
          SigmaKraft Studios is dedicated to premium casual games that respect the player. These four rules go into
          everything we build.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RULES.map(({ icon: Icon, title, text, tone }, i) => (
            <div key={title} data-tilt="14" className="panel rise p-6 hover:!border-sun">
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy">
                  <Icon className={`h-8 w-8 ${tone}`} aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-bold text-white/40">Rule {i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight">{title}</h3>
              <p className="mt-2 text-white/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Hq({ game }) {
  const ref = useRef(null)
  const { award } = game
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && award('hq'), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [award])

  const rows = [
    ['Registered name', show(COMPANY.legalName)],
    ['Business type', show(COMPANY.businessType)],
    ['Founder', show(COMPANY.ownerName)],
    ['Founded', show(COMPANY.founded)],
    ['Registered address', fullAddress()],
    ['Type of company', 'Game company (developer and publisher of its own games)'],
    ['What we do', 'We create and publish our own original mobile and browser games'],
    ['Platforms', 'Android, Web'],
    ['Udyam registration', show(COMPANY.udyamNumber)],
  ].filter(([, value]) => value)

  const contacts = [
    { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { icon: Phone, label: 'Phone', value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Address', value: fullAddress(), href: null },
  ].filter((c) => c.value)

  return (
    <section id="hq" className="border-t-2 border-line bg-navy/70 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <LevelTag n="5">Headquarters</LevelTag>
        <h2 className="title text3d mt-5">Who is behind the games</h2>
        <p className="mt-4 max-w-3xl text-lg text-white/75">
          {COMPANY.brand} is an independent game company based in India. We make and publish our own original games
          under our own name, and we are growing our catalogue with new titles. We do not build games for clients or
          offer development services.
        </p>
        <div ref={ref} className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div data-tilt="5" className="panel rise overflow-hidden">
            <div className="flex items-center gap-4 border-b-2 border-line bg-navy p-5">
              <img src="/logo.jpeg" alt="" width="72" height="72" loading="lazy" className="h-[4.5rem] w-[4.5rem] rounded-2xl border-2 border-line object-cover" />
              <div>
                <p className="font-display text-sm font-bold text-sun">Company card</p>
                <p className="font-display text-3xl font-extrabold leading-tight">{COMPANY.brand}</p>
              </div>
            </div>
            <dl>
              {rows.map(([label, value]) => (
                <div key={label} className="grid gap-1 border-b-2 border-line/60 px-5 py-4 last:border-0 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-display text-base font-bold text-white/55">{label}</dt>
                  <dd className="break-words text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="contact" className="panel flex flex-col p-6 sm:p-7">
            <p className="font-display text-sm font-bold text-sun">Contact &amp; support</p>
            <h3 className="mt-1 font-display text-3xl font-extrabold leading-tight">Say hello</h3>
            <p className="mt-2 text-white/75">Feedback, questions, or a bug to report: we read everything.</p>
            <ul className="mt-6 flex-1 space-y-4">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy">
                    <Icon className="h-5 w-5 text-sky" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-bold text-white/55">{label}</span>
                    {href ? (
                      <a href={href} className="block break-words text-white hover:text-sun">{value}</a>
                    ) : (
                      <span className="block break-words text-white">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            {COMPANY.email && (
              <a href={`mailto:${COMPANY.email}`} className="btn btn-sky mt-7 w-full">
                <Mail className="h-5 w-5" aria-hidden="true" /> Send a message
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <LevelTag n="6">Help desk</LevelTag>
        <h2 className="title text3d mt-5">Questions players ask</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {FAQ.map(({ q, a }) => (
            <div key={q} className="panel rise p-6">
              <h3 className="font-display text-2xl font-extrabold leading-tight">{q}</h3>
              <p className="mt-2 text-lg text-white/75">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer({ game }) {
  const address = fullAddress()
  return (
    <footer className="border-t-2 border-line pb-28 pt-12 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_1.4fr]">
          <div>
            <p className="font-display text-3xl font-extrabold leading-none">
              Sigma<span className="text-sun">Kraft</span> <span className="text-white/50">Studios</span>
            </p>
            <p className="mt-3 max-w-xs text-white/60">Independent game company making and publishing its own premium casual games.</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-display text-base font-bold text-white/50">World map</p>
            <ul className="mt-3 space-y-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-white/80 hover:text-sun">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Legal">
            <p className="font-display text-base font-bold text-white/50">Legal</p>
            <ul className="mt-3 space-y-2">
              {LEGAL.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => game.award('fineprint')} className="text-white/80 hover:text-sun">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t-2 border-line pt-6 text-sm text-white/50">
          © {new Date().getFullYear()} {show(COMPANY.legalName, COMPANY.brand)}. All rights reserved.
          {address ? ` · ${address}` : ''}
        </p>
      </div>
    </footer>
  )
}

function QuestLog({ game }) {
  const [open, setOpen] = useState(false)
  const { player, reset } = game
  const doneCount = QUESTS.filter((q) => player.done[q.id]).length

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {open && (
        <div className="panel max-h-[70vh] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto p-5" role="dialog" aria-label="Quest log">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl font-extrabold leading-none">Quest log</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close quest log" className="grid h-9 w-9 place-items-center rounded-full bg-navy hover:text-sun">
              <X className="h-5 w-5" />
            </button>
          </div>
          <ul className="mt-4 space-y-2.5">
            {QUESTS.map((q) => {
              const done = Boolean(player.done[q.id])
              return (
                <li key={q.id} className={`flex items-center gap-3 rounded-2xl p-3 ${done ? 'bg-lime/15' : 'bg-navy'}`}>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${done ? 'bg-lime text-night' : 'border-2 border-line'}`}>
                    {done && <Check className="h-4 w-4" strokeWidth={3.5} aria-hidden="true" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold leading-tight">{q.title}</span>
                    <span className="block text-sm text-white/60">{q.hint}</span>
                  </span>
                  <span className="font-display text-sm font-bold text-sun">{done ? 'Done' : `+${QUEST_XP} XP`}</span>
                </li>
              )
            })}
          </ul>
          {doneCount === QUESTS.length && (
            <p className="mt-4 rounded-2xl bg-sun p-3 text-center font-display text-lg font-extrabold text-night">All quests complete. You are a Legend!</p>
          )}
          <button type="button" onClick={reset} className="mt-4 text-sm text-white/50 underline hover:text-white">
            Reset my progress
          </button>
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="btn btn-sun !px-5 !py-3.5">
        <Trophy className="h-5 w-5" aria-hidden="true" /> Quests {doneCount}/{QUESTS.length}
      </button>
    </div>
  )
}

function Toast({ toast }) {
  if (!toast) return null
  return (
    <div key={toast.key} role="status" className="pointer-events-none fixed left-1/2 top-24 z-50 flex w-max max-w-[calc(100vw-2rem)] animate-pop items-center gap-3 rounded-2xl border-2 border-night bg-sun px-5 py-3 text-night shadow-[0_6px_0_#b98300]">
      <Trophy className="h-7 w-7 shrink-0" aria-hidden="true" />
      <span>
        <span className="block font-display text-lg font-extrabold leading-tight">Quest complete: {toast.title}</span>
        <span className="block text-sm font-bold">{toast.text}</span>
      </span>
    </div>
  )
}

function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t-2 border-line bg-night md:hidden" aria-label="Mobile">
      {NAV.map(({ label, href, icon: Icon }) => (
        <a key={href} href={href} className="flex flex-col items-center gap-1 py-3 font-display text-sm font-bold text-white/75 active:text-sun">
          <Icon className="h-6 w-6" aria-hidden="true" /> {label}
        </a>
      ))}
    </nav>
  )
}

export default function App() {
  const game = usePlayer()
  use3d()
  return (
    <>
      <Hud game={game} />
      <main>
        <Hero game={game} />
        <Games game={game} />
        <About game={game} />
        <Rules />
        <Bonus game={game} />
        <Hq game={game} />
        <Faq />
      </main>
      <Footer game={game} />
      <QuestLog game={game} />
      <Toast toast={game.toast} />
      <MobileNav />
    </>
  )
}
