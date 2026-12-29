// Plain-HTML pages besides the games: the list of all games, About and 404.
// Built by vite.config.js from the same texts as the rest. Only true statements.
import { COMPANY, SOCIAL } from './company.js'
import { ABOUT_TEXT, FAQ, ORG, SITE } from './content.js'
import { esc, ld } from './gamePage.js'
import { ALL_GAMES, APPS, COMING, WEB_GAMES } from './games.js'

const OUT = ALL_GAMES.length + COMING.filter((g) => g.play).length

function shell({ path, title, desc, body, graph, bg, index = true }) {
  const url = `${SITE.url}${path}`
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="${bg}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${index ? `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}${SITE.share}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${ld(graph)}</script>` : '<meta name="robots" content="noindex">'}
<link rel="icon" type="image/jpeg" href="/logo.jpeg">
<link rel="stylesheet" href="%CSS%">
</head>
<body class="bg-white">
<header class="flex items-center justify-between gap-3 p-3 sm:p-5" style="background:${bg}">
  <a href="/" class="hud !py-1 !pl-1"><img src="/logo.jpeg" alt="" width="40" height="40" class="h-10 w-10 rounded-full object-cover"> SigmaKraft</a>
  <nav aria-label="Main" class="flex gap-2"><a href="/games/" class="hud hover:bg-sun">Games</a><a href="/about/" class="hud hover:bg-sun">About</a></nav>
</header>
<main>${body}</main>
<footer class="bg-ink py-10 text-white">
  <p class="wrap leading-loose">Made by <a href="/" class="link">SigmaKraft Studios</a>, an independent game company in India. <a href="/games/" class="link ml-4">All games</a> <a href="/about/" class="link ml-4">About</a> <a href="/legal/privacy-policy.html" class="link ml-4">Privacy Policy</a> <a href="/legal/terms-and-conditions.html" class="link ml-4">Terms &amp; Conditions</a><br>${SOCIAL.map(([name, link]) => `<a href="${link}" target="_blank" rel="noopener" class="link mr-4">${name}</a>`).join('')}</p>
</footer>
</body>
</html>
`
}

const crumbs = (name, path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE.url}${path}` },
  ],
})
const hero = (bg, h1, p) => `
  <section style="background:${bg}"><div class="wrap pb-16 pt-8 lg:pb-24 lg:pt-14">
    <h1 class="title">${esc(h1)}</h1>
    <p class="mt-6 max-w-3xl text-xl leading-relaxed">${esc(p)}</p>
  </div></section>`
const card = (g) => `<li><a href="${g.page}" class="block"><img src="${g.img('card.jpg')}" alt="${esc(g.name)}, a ${esc(g.kind)}" width="640" height="360" loading="lazy" class="mb-4 w-full rounded-3xl border-[3px] border-ink"><span class="font-display text-3xl leading-none">${esc(g.name)}</span></a><p class="mt-3 text-lg leading-relaxed">${esc(g.intro)}</p></li>`
const fact = (g, k) => esc(g.facts.find(([x]) => x === k)?.[1] || '')

const gamesPage = () => shell({
  path: '/games/',
  bg: '#5CC8FF',
  title: 'Free Browser Games by SigmaKraft Studios | No Download',
  desc: `All ${OUT} games by SigmaKraft Studios: ${WEB_GAMES.length} free browser games for phone and computer, and two free games for Android. See which one fits you.`,
  graph: [ORG, crumbs('Games', '/games/'), {
    '@type': 'CollectionPage', name: 'All games by SigmaKraft Studios', url: `${SITE.url}/games/`, publisher: { '@id': ORG['@id'] },
    mainEntity: { '@type': 'ItemList', itemListElement: ALL_GAMES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: `${SITE.url}${g.page}` })) },
  }],
  body: `${hero('#5CC8FF', 'All games by SigmaKraft Studios', `SigmaKraft Studios has ${OUT} games you can play now. ${WEB_GAMES.length} run free in the browser on a phone, tablet or computer, with nothing to download. Color Sort and Star Lift are free apps for Android.`)}
  <section class="wrap py-16 lg:py-24">
    <h2 class="title">Which game should I play?</h2>
    <div class="mt-8 overflow-x-auto"><table class="w-full min-w-[44rem] text-left text-lg">
      <thead><tr><th scope="col" class="py-3 pr-4">Game</th><th scope="col" class="py-3 pr-4">Type</th><th scope="col" class="py-3 pr-4">Good for</th><th scope="col" class="py-3">Length</th></tr></thead>
      <tbody>${ALL_GAMES.map((g) => `<tr class="border-t-2 border-ink/20 align-top"><th scope="row" class="py-3 pr-4"><a href="${g.page}" class="link">${esc(g.short || g.name)}</a></th><td class="py-3 pr-4">${esc(g.kind[0].toUpperCase() + g.kind.slice(1))}</td><td class="py-3 pr-4">${fact(g, 'Good for')}</td><td class="py-3">${fact(g, 'Length')}</td></tr>`).join('')}</tbody>
    </table></div>
    <h2 class="title mt-20">Free browser games</h2>
    <ul class="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${WEB_GAMES.map(card).join('')}</ul>
    <h2 class="title mt-20">Android games</h2>
    <ul class="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${APPS.map(card).join('')}</ul>
    <p class="mt-10 text-lg">${COMING.map((g) => g.play ? `<a href="${g.play}" target="_blank" rel="noopener" class="link">${esc(g.name)}</a> is also on Google Play.` : `Coming to Android next: ${esc(g.name)}.`).join(' ')}</p>
  </section>`,
})

const aboutPage = () => shell({
  path: '/about/',
  bg: '#8FE0FF',
  title: 'About SigmaKraft Studios | Independent Game Company, India',
  desc: 'SigmaKraft Studios is an independent game company in India that makes its own free casual games for web browsers and Android. Who we are and how to reach us.',
  graph: [ORG, crumbs('About', '/about/'), { '@type': 'AboutPage', name: 'About SigmaKraft Studios', url: `${SITE.url}/about/`, mainEntity: { '@id': ORG['@id'] } }],
  body: `${hero('#8FE0FF', 'About SigmaKraft Studios', ABOUT_TEXT)}
  <section class="wrap grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
    <div><h2 class="title">In short</h2><table class="mt-6 w-full text-left text-lg"><tbody>${[
      ['Name', esc(SITE.name)], ['What we do', 'Make and publish our own casual games'], ['Based in', esc(COMPANY.country)],
      ['Platforms', 'Web browsers and Android'], ['Games out now', `<a href="/games/" class="link">${OUT} games</a>`],
      ['Price', 'Free to play, with ads. Color Sort and Star Lift also have optional purchases'], ['Contact', `<a href="mailto:${esc(COMPANY.email)}" class="link break-all">${esc(COMPANY.email)}</a>`],
    ].map(([k, v]) => `<tr class="border-t-2 border-ink/20"><th scope="row" class="w-2/5 py-3 pr-4 align-top">${k}</th><td class="py-3">${v}</td></tr>`).join('')}</tbody></table><p class="mt-4 text-sm text-ink/70">We use AI tools in our work.</p></div>
    <div><h2 class="title">Our games</h2><ul class="mt-6 space-y-4 text-lg">${ALL_GAMES.map((g) => `<li><a href="${g.page}" class="link">${esc(g.name)}</a>: ${esc(g.tagline)}</li>`).join('')}</ul></div>
  </section>
  <section class="bg-sun"><div class="wrap py-16 lg:py-24"><h2 class="title">Questions about the studio</h2>
    <div class="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">${FAQ.map(({ q, a }) => `<div><h3 class="font-display text-2xl leading-tight">${esc(q)}</h3><p class="mt-2 text-lg leading-relaxed">${esc(a)}</p></div>`).join('')}</div>
  </div></section>`,
})

const lostPage = () => shell({
  path: '/404.html', bg: '#FFCF33', index: false, title: 'Page not found | SigmaKraft Studios', desc: 'This page does not exist.',
  body: `${hero('#FFCF33', 'Wrong turn', 'This page does not exist. The games are this way.')}
  <section class="wrap py-16"><ul class="grid grid-cols-2 gap-6 lg:grid-cols-3">${ALL_GAMES.map((g) => `<li><a href="${g.page}" class="link text-xl">${esc(g.name)}</a></li>`).join('')}</ul></section>`,
})

export const SITE_PAGES = [
  { path: '/games/', file: 'games/index.html', html: gamesPage },
  { path: '/about/', file: 'about/index.html', html: aboutPage },
  { path: '/404.html', file: '404.html', html: lostPage, hidden: true },
]
