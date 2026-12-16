// Builds the plain-HTML page of one game. Runs at build time (vite.config.js),
// so search engines and AI assistants read the full page without JavaScript.
import { SITE } from './content.js'
import { ALL_GAMES } from './games.js'

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const ld = (graph) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')

export const gameSchema = (g, org) => ({
  '@type': ['VideoGame', g.app ? 'MobileApplication' : 'WebApplication'],
  '@id': `${SITE.url}${g.page}#game`,
  name: g.name,
  url: `${SITE.url}${g.page}`,
  description: g.intro,
  image: `${SITE.url}${g.img('cover.jpg')}`,
  ...(g.screens ? { screenshot: g.screens.map((_, i) => `${SITE.url}${g.img(`screen-${i + 1}.jpg`)}`) } : {}),
  genre: g.genre,
  gamePlatform: g.app ? 'Android' : 'Web browser',
  applicationCategory: 'GameApplication',
  operatingSystem: g.app ? 'Android' : 'Any (web browser)',
  playMode: 'SinglePlayer',
  inLanguage: 'en',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', url: g.play },
  publisher: { '@id': org },
  author: { '@id': org },
})

const playButton = (g, cls = '') =>
  `<a href="${g.play}" target="_blank" rel="noopener" class="btn btn-sun !px-9 !py-5 !text-2xl ${cls}">${g.app ? 'Get it on Google Play' : `▶ Play ${esc(g.name)}`}</a>`

export function gamePage(g, css) {
  const url = `${SITE.url}${g.page}`
  const cover = `${SITE.url}${g.img('cover.jpg')}`
  const title = g.app ? `${g.name} | ${g.seoTitle} | SigmaKraft` : `${g.name}: ${g.seoTitle} | SigmaKraft`
  const short = g.short || g.name
  const facts = [
    ['Type of game', g.kind[0].toUpperCase() + g.kind.slice(1)],
    ['Price', g.app ? 'Free, with ads and optional purchases' : 'Free, paid for by ads'],
    ['Plays on', g.app ? 'Android phones and tablets' : 'Phone, tablet and computer, in the browser'],
    ...g.facts,
    ['Made by', `${SITE.name}, India`],
  ]
  const org = `${SITE.url}/#organization`
  const schema = ld([
    { '@type': 'Organization', '@id': org, name: SITE.name, url: `${SITE.url}/`, logo: `${SITE.url}${SITE.image}` },
    gameSchema(g, org),
    ...(g.app ? [] : [{
      '@type': 'VideoObject',
      name: `${g.name} gameplay`,
      description: `Gameplay of ${g.name}, a free ${g.kind} by ${SITE.name}.`,
      thumbnailUrl: cover,
      contentUrl: `${SITE.url}${g.img('gameplay.mp4')}`,
      uploadDate: '2026-12-16T00:00:00+05:30',
    }]),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: g.name, item: url },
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
<meta name="theme-color" content="#080C26">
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
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${css}">
<script type="application/ld+json">${schema}</script>
</head>
<body>
<header class="border-b-2 border-line bg-night">
  <div class="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
    <a href="/" class="flex items-center gap-3">
      <img src="/logo.jpeg" alt="SigmaKraft Studios logo" width="52" height="52" class="h-[3.25rem] w-[3.25rem] rounded-2xl border-2 border-line object-cover">
      <span class="font-display text-2xl font-extrabold leading-none">Sigma<span class="text-sun">Kraft</span></span>
    </a>
    <a href="/#games" class="rounded-full px-4 py-2 font-display text-lg font-bold text-white/75 hover:bg-card hover:text-sun">All games</a>
  </div>
</header>
<main>
  <section class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
    <div class="text-center lg:order-none lg:text-left">
      <p class="chip !text-base">${esc(g.genre)} · Free · ${g.app ? 'Android' : 'Browser'}</p>
      <h1 class="text3d mt-5 font-display text-5xl font-extrabold leading-[0.95] ${g.app ? 'sm:text-6xl' : 'sm:text-7xl'}">${esc(g.name)}</h1>
      <p class="mt-5 font-display text-2xl font-bold text-sun">${esc(g.tagline)}</p>
      <p class="mt-4 text-xl text-white/80">${esc(g.intro)}</p>
      <div class="mt-8">${playButton(g)}</div>
      <p class="mt-4 text-sm text-white/60">${g.app ? 'For Android phones and tablets.' : 'Opens on GamePix. No download.'}</p>
    </div>
    <a href="${g.play}" target="_blank" rel="noopener" class="order-first block lg:order-none" aria-label="${g.app ? `${esc(g.name)} on Google Play` : `Play ${esc(g.name)} on GamePix`}">
      <img src="${g.img('cover.jpg')}" alt="${esc(g.name)}, a ${esc(g.kind)}" width="1280" height="720" class="w-full rounded-3xl border-4 border-line">
    </a>
  </section>

  ${g.app ? `<section class="border-y-2 border-line bg-navy/70 py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 class="title">See it in action</h2>
      <div class="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-10">
        ${g.screens.map((alt, i) => `<img src="${g.img(`screen-${i + 1}.jpg`)}" alt="${esc(alt)}" width="576" height="1280" loading="lazy" class="${i === 2 ? 'hidden md:block ' : ''}w-full rounded-3xl border-4 border-line">`).join('\n        ')}
      </div>
    </div>
  </section>` : `<section class="border-y-2 border-line bg-navy/70 py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 class="title">See it in action</h2>
      <video class="mt-8 aspect-video w-full rounded-3xl border-4 border-line bg-night" controls playsinline preload="none" poster="${g.img('shot-1.jpg')}" width="1280" height="720" aria-label="${esc(g.name)} gameplay video">
        <source src="${g.img('gameplay.mp4')}" type="video/mp4">
      </video>
      <div class="mt-6 grid gap-6 sm:grid-cols-2">
        ${[2, 3].map((n) => `<img src="${g.img(`shot-${n}.jpg`)}" alt="${esc(g.name)} screenshot ${n - 1}" width="960" height="540" loading="lazy" class="w-full rounded-3xl border-2 border-line">`).join('\n        ')}
      </div>
    </div>
  </section>`}

  <section class="mx-auto max-w-6xl px-4 py-14 sm:px-6">
    <div class="grid gap-10 md:grid-cols-2">
      ${g.sections.map(([h, t]) => `<div><h2 class="font-display text-3xl font-extrabold leading-tight">${esc(h)}</h2><p class="mt-3 text-lg text-white/75">${esc(t)}</p></div>`).join('\n      ')}
    </div>
    <h2 class="title mt-14">${esc(short)} at a glance</h2>
    <table class="mt-6 w-full text-left text-lg">
      <tbody>
        ${facts.map(([k, v]) => `<tr class="border-b-2 border-line/60"><th scope="row" class="w-2/5 py-3 pr-4 align-top font-display font-bold text-white/60 sm:w-56">${esc(k)}</th><td class="py-3">${esc(v)}</td></tr>`).join('\n        ')}
      </tbody>
    </table>
    <h2 class="title mt-14">How to play ${esc(short)}</h2>
    <dl class="mt-6 grid gap-6 md:grid-cols-2">
      ${g.controls.map(([d, t]) => `<div class="panel p-6"><dt class="font-display text-2xl font-extrabold text-sky">${esc(d)}</dt><dd class="mt-2 text-lg text-white/80">${esc(t)}</dd></div>`).join('\n      ')}
    </dl>
    <h2 class="title mt-14">Questions about ${esc(short)}</h2>
    <div class="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
      ${g.faq.map(({ q, a }) => `<div><h3 class="font-display text-2xl font-extrabold leading-tight">${esc(q)}</h3><p class="mt-2 text-lg text-white/75">${esc(a)}</p></div>`).join('\n      ')}
    </div>
    <div class="mt-12 text-center">${playButton(g)}</div>
  </section>

  <section class="border-t-2 border-line bg-navy/70 py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 class="title">More games from SigmaKraft</h2>
      <ul class="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
        ${more.map((x) => `<li><a href="${x.page}" class="block font-display text-xl font-bold hover:text-sun"><img src="${x.img('card.jpg')}" alt="" width="640" height="360" loading="lazy" class="mb-2 w-full rounded-2xl border-2 border-line">${esc(x.short || x.name)}</a></li>`).join('\n        ')}
      </ul>
    </div>
  </section>
</main>
<footer class="border-t-2 border-line py-10">
  <p class="mx-auto max-w-6xl px-4 text-white/60 sm:px-6">Made by <a href="/" class="text-white hover:text-sun">SigmaKraft Studios</a>, an independent game company in India · <a href="/legal/privacy-policy.html" class="hover:text-sun">Privacy Policy</a> · <a href="/legal/terms-and-conditions.html" class="hover:text-sun">Terms &amp; Conditions</a></p>
</footer>
</body>
</html>
`
}
