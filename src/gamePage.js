// Builds the plain-HTML page of one game. Runs at build time (vite.config.js),
// so search engines and AI assistants read the full page without JavaScript.
import { SOCIAL } from './company.js'
import { ORG, SITE } from './content.js'
import { ALL_GAMES, liveOn } from './games.js'
import { COLORS, textOn } from './palette.js'

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const ld = (graph) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')

export const gameSchema = (g, org) => ({
  '@type': g.only ? 'VideoGame' : ['VideoGame', g.app ? 'MobileApplication' : 'WebApplication'],
  '@id': `${SITE.url}${g.page}#game`,
  name: g.name,
  url: `${SITE.url}${g.page}`,
  sameAs: [...new Set([g.play, g.roblox].filter(Boolean))],
  description: g.intro,
  image: `${SITE.url}${g.img('cover.jpg')}`,
  ...(g.screens ? { screenshot: g.screens.map((_, i) => `${SITE.url}${g.img(`screen-${i + 1}.jpg`)}`) } : {}),
  genre: g.genre,
  gamePlatform: g.app ? 'Android' : g.only ? 'Roblox' : g.roblox ? ['Web browser', 'Roblox'] : 'Web browser',
  applicationCategory: 'GameApplication',
  ...(g.only ? {} : { operatingSystem: g.app ? 'Android' : 'Any (web browser)' }),
  playMode: g.only ? 'MultiPlayer' : 'SinglePlayer',
  inLanguage: 'en',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: g.play },
  publisher: { '@id': org },
  author: { '@id': org },
})

const playButton = (g) =>
  `<a href="${g.play}" target="_blank" rel="noopener" class="btn btn-ink !px-9 !py-5 !text-2xl">${g.app ? 'Get it on Google Play' : g.only ? '▶ Play on Roblox' : `▶ Play ${esc(g.name)}`}</a>${g.roblox && !g.only ? ` <a href="${g.roblox}" target="_blank" rel="noopener" class="btn btn-ink mt-3 !px-9 !py-5 !text-2xl">Play on Roblox</a>` : ''}`

export function gamePage(g, css, js) {
  const { bg } = COLORS[g.slug]
  const ink = textOn(g.slug)
  const url = `${SITE.url}${g.page}`
  const cover = `${SITE.url}${g.img('cover.jpg')}`
  const title = g.app ? `${g.name} | ${g.seoTitle} | SigmaKraft` : `${g.name}: ${g.seoTitle} | SigmaKraft`
  const short = g.short || g.name
  const facts = [
    ['Type of game', g.kind[0].toUpperCase() + g.kind.slice(1)],
    ['Price', g.app ? 'Free, with ads and optional purchases' : g.only ? 'Free' : 'Free, paid for by ads'],
    ['Plays on', g.app ? 'Android phones and tablets' : g.only ? 'Roblox, on computer, phone and tablet' : `Phone, tablet and computer, in the browser${g.roblox ? '. Also on Roblox' : ''}`],
    ...g.facts,
    ['Made by', `${SITE.name}, India`],
  ]
  const org = `${SITE.url}/#organization`
  const schema = ld([
    ORG,
    gameSchema(g, org),
    ...(g.app ? [] : [{
      '@type': 'VideoObject',
      name: `${g.name} gameplay`,
      description: `Gameplay of ${g.name}, a free ${g.kind} by ${SITE.name}.`,
      thumbnailUrl: cover,
      contentUrl: `${SITE.url}${g.img('gameplay.mp4')}`,
      uploadDate: `${g.slug === 'shellfort' ? '2026-12-16' : '2027-01-01'}T00:00:00+05:30`,
    }]),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Games', item: `${SITE.url}/games/` },
        { '@type': 'ListItem', position: 3, name: g.name, item: url },
      ],
    },
    { '@type': 'FAQPage', mainEntity: g.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ])
  const more = ALL_GAMES.filter((x) => x.slug !== g.slug)

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="${bg}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(g.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/jpeg" href="/logo.jpeg">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(g.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${cover}">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="720">
<meta property="og:image:alt" content="${esc(g.name)} cover picture">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${css}">
<script type="module" src="${js}"></script>
<script type="application/ld+json">${schema}</script>
</head>
<body class="bg-white">
<header class="flex items-center justify-between gap-3 p-3 sm:p-5" style="background:${bg}">
  <a href="/" class="hud !py-1 !pl-1"><img src="/logo.jpeg" alt="" width="40" height="40" class="h-10 w-10 rounded-full object-cover"> SigmaKraft</a>
  <a href="/games/" class="hud hover:bg-sun">All free games</a>
</header>
<main>
  <section style="background:${bg};color:${ink}">
    <div class="wrap grid items-center gap-4 pb-14 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-[1fr_1.1fr]">
      <div class="lg:pb-10">
        <h1 class="font-display text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">${esc(short)}${g.h1 ? ` <span class="mt-3 block text-2xl leading-tight sm:text-3xl">${esc(g.h1)}</span>` : ''}</h1>
        <p class="mt-5 font-display text-2xl sm:text-3xl">${esc(g.tagline)}</p>
        <p class="mt-4 max-w-xl text-xl leading-relaxed">${esc(g.intro)}</p>
        <div class="mt-8">${playButton(g)}</div>
        <p class="mt-4 text-lg">${g.app ? 'Free, for Android phones and tablets.' : g.only ? 'Free on Roblox, for ages 16+ for now, up to 8 players on a server.' : `Free on GamePix. No download.${g.roblox ? ' The Roblox version is for ages 16+ for now, up to 8 players.' : ''}`}</p>${g.app || g.only ? '' : `
        <p class="mt-2 text-lg">Got an Android phone? <a href="/testers/" class="link">Test the app before it is published</a>.</p>`}
      </div>
      <canvas data-toy="${g.slug}" data-cover="${g.img('cover.jpg')}" class="order-first h-[22rem] w-full sm:h-[30rem] lg:order-none lg:h-[40rem]" role="img" aria-label="${esc(short)} as a 3D toy. Tap it."></canvas>
    </div>
  </section>

  ${g.about ? `<section class="wrap pt-16 lg:pt-24">
    <h2 class="title">${esc(g.about[0])}</h2>
    <p class="mt-6 max-w-3xl text-xl leading-relaxed">${esc(g.about[1])}</p>
  </section>` : ''}
  <section class="wrap py-16 lg:py-24">
    <h2 class="title">See it in action</h2>
    ${g.app ? `<div class="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-10">
      ${g.screens.map((alt, i) => `<img src="${g.img(`screen-${i + 1}.jpg`)}" alt="${esc(alt)}" width="576" height="${g.screenH || 1280}" loading="lazy" class="${i === 2 ? 'hidden md:block ' : ''}w-full rounded-[2rem] border-[6px] border-ink">`).join('\n      ')}
    </div>` : `<video class="mt-8 aspect-video w-full rounded-[2rem] border-[3px] border-ink bg-ink" controls playsinline preload="none" poster="${g.img('cover.jpg')}" width="1280" height="720" aria-label="${esc(g.name)} gameplay video">
      <source src="${g.img('gameplay.mp4')}" type="video/mp4">
    </video>
    <div class="mt-5 grid gap-5 sm:grid-cols-2">
      ${[2, 3].map((n) => `<img src="${g.img(`shot-${n}.jpg`)}" alt="${esc(g.name)} screenshot ${n - 1}" width="960" height="540" loading="lazy" class="w-full rounded-[2rem] border-[3px] border-ink">`).join('\n      ')}
    </div>`}
  </section>

  <section style="background:${bg};color:${ink}">
    <div class="wrap grid gap-12 py-16 md:grid-cols-2 lg:py-24">
      ${g.sections.map(([h, t]) => `<div><h2 class="font-display text-4xl leading-none">${esc(h)}</h2><p class="mt-4 text-xl leading-relaxed">${esc(t)}</p></div>`).join('\n      ')}
    </div>
  </section>

  <section class="wrap py-16 lg:py-24">
    <div class="grid gap-14 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 class="title">How to play</h2>
        <dl class="mt-8 space-y-6">
          ${g.controls.map(([d, t]) => `<div><dt class="font-display text-2xl leading-none">${esc(d)}</dt><dd class="mt-2 text-lg leading-relaxed">${esc(t)}</dd></div>`).join('\n          ')}
        </dl>
      </div>
      <div>
        <h2 class="title">${esc(short)} at a glance</h2>
        <table class="mt-6 w-full text-left text-lg">
          <tbody>
            <tr><th scope="row" class="w-2/5 py-3 pr-4 align-top font-bold">Live on</th><td class="py-3">${liveOn(g).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" class="link">${n}</a>`).join(', ')}</td></tr>
            ${facts.map(([k, v]) => `<tr class="border-t-2 border-ink/20"><th scope="row" class="w-2/5 py-3 pr-4 align-top font-bold">${esc(k)}</th><td class="py-3">${esc(v)}</td></tr>`).join('\n            ')}
          </tbody>
        </table>
      </div>
    </div>
    <h2 class="title mt-20">Questions about ${esc(short)}</h2>
    <div class="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">
      ${g.faq.map(({ q, a }) => `<div><h3 class="font-display text-2xl leading-tight">${esc(q)}</h3><p class="mt-2 text-lg leading-relaxed">${esc(a)}</p></div>`).join('\n      ')}
    </div>
    <div class="mt-12">${playButton(g)}</div>
  </section>

  <section class="bg-sun">
    <div class="wrap py-16 lg:py-24">
      <h2 class="title">More free games</h2>
      <ul class="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
        ${more.map((x) => `<li><a href="${x.page}" class="block font-display text-xl leading-tight"><img src="${x.img('card.jpg')}" alt="" width="640" height="360" loading="lazy" class="mb-3 w-full rounded-3xl border-[3px] border-ink transition-transform duration-150 hover:-rotate-1 hover:scale-[1.03]">${esc(x.short || x.name)}</a><p class="mt-1 leading-snug">${esc(x.kind[0].toUpperCase() + x.kind.slice(1))}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
</main>
<footer class="bg-ink py-10 text-white">
  <p class="wrap leading-loose">Made by <a href="/" class="link">SigmaKraft Studios</a>, an independent game company in India. <a href="/games/" class="link ml-4">All games</a> <a href="/about/" class="link ml-4">About</a> <a href="/testers/" class="link ml-4">Test our Android games</a> <a href="/legal/privacy-policy.html" class="link ml-4">Privacy Policy</a> <a href="/legal/terms-and-conditions.html" class="link ml-4">Terms &amp; Conditions</a><br>${SOCIAL.map(([name, link]) => `<a href="${link}" target="_blank" rel="noopener" class="link mr-4">${name}</a>`).join('')}</p>
</footer>
</body>
</html>
`
}
