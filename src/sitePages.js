// Plain-HTML pages besides the games: the list of all games, About and 404.
// Built by vite.config.js from the same texts as the rest. Only true statements.
import { COMPANY, SOCIAL } from './company.js'
import { ABOUT_TEXT, FAQ, ORG, SITE } from './content.js'
import { esc, ld } from './gamePage.js'
import { ALL_GAMES, APPS, COMING, FIRST_TESTS, PLATFORMS, ROBLOX_GAMES, TEST_GROUP, WEB_GAMES, liveOn, testLink } from './games.js'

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
  <p class="wrap leading-loose">Made by <a href="/" class="link">SigmaKraft Studios</a>, an independent game company in India. <a href="/games/" class="link ml-4">All games</a> <a href="/about/" class="link ml-4">About</a> <a href="/testers/" class="link ml-4">Test our Android games</a> <a href="/legal/privacy-policy.html" class="link ml-4">Privacy Policy</a> <a href="/legal/terms-and-conditions.html" class="link ml-4">Terms &amp; Conditions</a><br>${SOCIAL.map(([name, link]) => `<a href="${link}" target="_blank" rel="noopener" class="link mr-4">${name}</a>`).join('')}</p>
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
  desc: `All ${OUT} games by SigmaKraft Studios: ${WEB_GAMES.length} free browser games, six Roblox games and two Android games. See which one fits you.`,
  graph: [ORG, crumbs('Games', '/games/'), {
    '@type': 'CollectionPage', name: 'All games by SigmaKraft Studios', url: `${SITE.url}/games/`, publisher: { '@id': ORG['@id'] },
    mainEntity: { '@type': 'ItemList', itemListElement: ALL_GAMES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: `${SITE.url}${g.page}` })) },
  }],
  body: `${hero('#5CC8FF', 'All games by SigmaKraft Studios', `SigmaKraft Studios has ${OUT} games you can play now. ${WEB_GAMES.length} run free in the browser on a phone, tablet or computer, with nothing to download. Those eight are on Roblox too, together with Avalunch!, Colony Ridge, Tower Tumble!, Sticky Tongue!, Magnet Mayhem! and Tilty House! Color Sort and Star Lift are free apps for Android.`)}
  <section class="wrap py-16 lg:py-24">
    <h2 class="title">Where to play</h2>
    <ul class="mb-20 mt-8 text-lg">${PLATFORMS.map((p) => `<li class="grid gap-x-8 gap-y-2 border-t-2 border-ink/20 py-5 md:grid-cols-[14rem_1fr_auto]"><strong class="font-display text-3xl font-normal leading-none">${p.name}</strong><span class="leading-relaxed">${esc(p.how)}</span><a href="#${p.id}" class="link">${p.games.length} games</a></li>`).join('')}</ul>
    <h2 class="title">Which game should I play?</h2>
    <div class="mt-8 overflow-x-auto"><table class="w-full min-w-[56rem] text-left text-lg">
      <thead><tr><th scope="col" class="py-3 pr-4">Game</th><th scope="col" class="py-3 pr-4">Type</th><th scope="col" class="py-3 pr-4">Good for</th><th scope="col" class="py-3 pr-4">Length</th><th scope="col" class="py-3">Play it on</th></tr></thead>
      <tbody>${ALL_GAMES.map((g) => `<tr class="border-t-2 border-ink/20 align-top"><th scope="row" class="py-3 pr-4"><a href="${g.page}" class="link">${esc(g.short || g.name)}</a></th><td class="py-3 pr-4">${esc(g.kind[0].toUpperCase() + g.kind.slice(1))}</td><td class="py-3 pr-4">${fact(g, 'Good for')}</td><td class="py-3 pr-4">${fact(g, 'Length')}</td><td class="whitespace-nowrap py-3">${liveOn(g).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" class="link" aria-label="${esc(g.name)} on ${n}">${n}</a>`).join(', ')}</td></tr>`).join('')}</tbody>
    </table></div>
    <h2 class="title mt-20" id="browser">Free browser games on GamePix</h2>
    <ul class="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${WEB_GAMES.map(card).join('')}</ul>
    <h2 class="title mt-20" id="roblox">On Roblox</h2>
    <p class="mt-6 max-w-3xl text-xl leading-relaxed">Free on Roblox, for players aged 16 and over for now. ${WEB_GAMES.map((g) => `<a href="${g.roblox}" target="_blank" rel="noopener" class="link">${esc(g.name)}</a>`).join(', ')} are there too. These six are only on Roblox:</p>
    <ul class="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${ROBLOX_GAMES.map(card).join('')}</ul>
    <h2 class="title mt-20" id="android">Android games on Google Play</h2>
    <p class="mt-6 max-w-3xl text-xl leading-relaxed">Got an Android phone? You can try our browser games as apps before they are published. <a href="/testers/" class="link">Become a tester</a>.</p>
    <ul class="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${APPS.map(card).join('')}</ul>
    <p class="mt-10 text-lg">${COMING.map((g) => g.play ? `<a href="${g.play}" target="_blank" rel="noopener" class="link">${esc(g.name)}</a> is also on Google Play.` : `Coming to Android next: ${esc(g.name)}.`).join(' ')}</p>
  </section>`,
})

const aboutPage = () => shell({
  path: '/about/',
  bg: '#8FE0FF',
  title: 'About SigmaKraft Studios | Independent Game Company, India',
  desc: 'SigmaKraft Studios is an independent game company in India that makes its own free casual games for browsers, Android and Roblox. Who we are and how to reach us.',
  graph: [ORG, crumbs('About', '/about/'), { '@type': 'AboutPage', name: 'About SigmaKraft Studios', url: `${SITE.url}/about/`, mainEntity: { '@id': ORG['@id'] } }],
  body: `${hero('#8FE0FF', 'About SigmaKraft Studios', ABOUT_TEXT)}
  <section class="wrap grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
    <div><h2 class="title">In short</h2><table class="mt-6 w-full text-left text-lg"><tbody>${[
      ['Name', esc(SITE.name)], ['What we do', 'Make and publish our own casual games'], ['Based in', esc(COMPANY.country)],
      ['Platforms', PLATFORMS.map((p) => `<a href="/games/#${p.id}" class="link">${p.name}</a> (${p.games.length} games)`).join('<br>')], ['Games out now', `<a href="/games/" class="link">${OUT} games</a>`],
      ['Price', 'Free to play. Browser and Android games show ads. Color Sort and Star Lift also have optional purchases'], ['Contact', `<a href="mailto:${esc(COMPANY.email)}" class="link break-all">${esc(COMPANY.email)}</a>`],
    ].map(([k, v]) => `<tr class="border-t-2 border-ink/20"><th scope="row" class="w-2/5 py-3 pr-4 align-top">${k}</th><td class="py-3">${v}</td></tr>`).join('')}</tbody></table><p class="mt-4 text-sm text-ink/70">We use AI tools in our work.</p></div>
    <div><h2 class="title">Our games</h2><ul class="mt-6 space-y-4 text-lg">${ALL_GAMES.map((g) => `<li><a href="${g.page}" class="link">${esc(g.name)}</a>: ${esc(g.tagline)}</li>`).join('')}</ul></div>
  </section>
  <section class="bg-sun"><div class="wrap py-16 lg:py-24"><h2 class="title">Questions about the studio</h2>
    <div class="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">${FAQ.map(({ q, a }) => `<div><h3 class="font-display text-2xl leading-tight">${esc(q)}</h3><p class="mt-2 text-lg leading-relaxed">${esc(a)}</p></div>`).join('')}</div>
  </div></section>`,
})

const TEST_FAQ = [
  ['Does testing cost anything?', 'No. The test versions are free. They show ads, like the finished games will.'],
  ['Why do I have to join a group first?', 'Google Play only shows a test version to people on our tester list. Joining the group puts you on that list.'],
  ['The page says the app is not available. What now?', 'Check that the browser and the Play Store use the same Google account that joined the group. If you joined a moment ago, wait a few minutes and open the link again.'],
  ['Why 14 days?', 'Google asks for at least 12 people who stay in the test for 14 days without a break before a new game may be published.'],
  ['Can I stop?', 'Yes, at any time. Open the same test link again and leave the test.'],
]
const testCard = (g) => `<li>${g.img ? `<img src="${g.img('card.jpg')}" alt="${esc(g.name)}, a ${esc(g.kind)}" width="640" height="360" loading="lazy" class="mb-4 w-full rounded-3xl border-[3px] border-ink">` : `<img src="/games/${g.slug}/card.jpg" alt="${esc(g.name)}" width="640" height="360" loading="lazy" class="mb-4 aspect-video w-full rounded-3xl border-[3px] border-ink object-cover">`}<h3 class="font-display text-3xl leading-none">${esc(g.name)}</h3><p class="mb-5 mt-3 text-lg leading-relaxed">${esc(g.tagline)}</p><a href="${testLink(g)}" target="_blank" rel="noopener" class="btn btn-ink">Test ${esc(g.name)}</a></li>`

const testersPage = () => shell({
  path: '/testers/',
  bg: '#FFCF33',
  title: 'Test New Android Games Free | SigmaKraft Studios',
  desc: 'Got an Android phone? Try our new games on Google Play before they are published. Join the tester group, pick a game and tell us what you think. Free.',
  graph: [ORG, crumbs('Test our Android games', '/testers/'), { '@type': 'WebPage', name: 'Test our Android games', url: `${SITE.url}/testers/`, publisher: { '@id': ORG['@id'] } },
    { '@type': 'FAQPage', mainEntity: TEST_FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  body: `${hero('#FFCF33', 'Play our Android games first', 'New Android games are on the way. Before Google lets us publish them, real people have to try them. If you have an Android phone, you can be one of them.')}
  <section class="wrap py-16 lg:py-24">
    <h2 class="title">Three steps, about two minutes</h2>
    <ol class="mt-8 grid gap-10 md:grid-cols-3">
      <li><h3 class="font-display text-2xl leading-tight">1. Join the tester group</h3><p class="mb-5 mt-2 text-lg leading-relaxed">Use the same Google account as in the Play Store on your phone.</p><a href="${TEST_GROUP}" target="_blank" rel="noopener" class="btn btn-ink">Join the group</a></li>
      <li><h3 class="font-display text-2xl leading-tight">2. Pick a game below</h3><p class="mt-2 text-lg leading-relaxed">Press its button, then "Become a tester", and install the game from the Play Store link on that page.</p></li>
      <li><h3 class="font-display text-2xl leading-tight">3. Stay for 14 days</h3><p class="mt-2 text-lg leading-relaxed">Keep the game installed and play now and then. Tell us what you did not like:<br><a href="mailto:${esc(COMPANY.email)}?subject=Game%20test" class="link">${esc(COMPANY.email)}</a></p></li>
    </ol>
    <h2 class="title mt-20">Please start with these three</h2>
    <ul class="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${FIRST_TESTS.map((s) => testCard(WEB_GAMES.find((g) => g.slug === s))).join('')}</ul>
    <h2 class="title mt-20">Want to test more?</h2>
    <ul class="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">${[...WEB_GAMES.filter((g) => !FIRST_TESTS.includes(g.slug)), ...COMING.filter((g) => !g.play)].map(testCard).join('')}</ul>
  </section>
  <section class="bg-sun"><div class="wrap py-16 lg:py-24"><h2 class="title">Good to know</h2>
    <div class="mt-8 grid gap-x-16 gap-y-8 md:grid-cols-2">${TEST_FAQ.map(([q, a]) => `<div><h3 class="font-display text-2xl leading-tight">${esc(q)}</h3><p class="mt-2 text-lg leading-relaxed">${esc(a)}</p></div>`).join('')}</div>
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
  { path: '/testers/', file: 'testers/index.html', html: testersPage, updated: '2026-12-29' },
  { path: '/404.html', file: '404.html', html: lostPage, hidden: true },
]
