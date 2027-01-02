// Plain-text site content shared by the page (App.jsx) and the build step
// (vite.config.js), which turns it into search-engine metadata, structured
// data and a no-JavaScript fallback. Edit text here and both stay in sync.
import { COMPANY, SOCIAL } from './company.js'
import { COMING, WEB_GAMES } from './games.js'

const NAMES = WEB_GAMES.map((g) => g.name)
const LIST = `${NAMES.slice(0, -1).join(', ')} and ${NAMES.at(-1)}`

export const SITE = {
  url: 'https://sigmakraftstudios.vercel.app',
  name: COMPANY.brand,
  title: 'SigmaKraft Studios | Free Browser Games to Play Online',
  description:
    'Play free browser games by SigmaKraft Studios, an independent game company in India: Puffo Dash, Zoovator, Raybloom, Shellfort and more. Also on Roblox and Android.',
  image: '/logo.jpeg',
  share: '/share-3d.jpg',
  // Change this day when page texts change. A false date makes Google ignore it.
  updated: '2027-01-01',
}

export const ABOUT_TEXT =
  'SigmaKraft Studios is an independent game company based in India. We design, build and publish our own original games, dedicated to one idea: games should respect the player, with polished visuals, honest monetization, and gameplay that is genuinely worth your time.'

// The one description of the studio for search engines, the same on every page.
export const ORG = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: ['SigmaKraft', 'Sigma Kraft Studios'],
  ...(COMPANY.legalName ? { legalName: COMPANY.legalName } : {}),
  url: `${SITE.url}/`,
  logo: `${SITE.url}${SITE.image}`,
  description: ABOUT_TEXT,
  email: COMPANY.email,
  sameAs: SOCIAL.map(([, url]) => url),
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: COMPANY.email },
}

export const GAMES = COMING.map((g) => ({ name: g.name, platform: g.play ? 'Android, on Google Play' : 'Coming soon to Android', genre: g.genre, play: g.play }))

export const FAQ = [
  {
    q: 'What is SigmaKraft Studios?',
    a: 'SigmaKraft Studios is an independent game company based in India. We design, build and publish our own original premium casual games for the web, Android and Roblox.',
  },
  {
    q: 'Which games has SigmaKraft Studios made?',
    a: `Eight of our browser games are free to play on GamePix: ${LIST}. All eight are also on Roblox, together with six more: Avalunch!, Colony Ridge, Tower Tumble!, Sticky Tongue!, Magnet Mayhem! and Tilty House!. Color Sort: Water Sort Puzzle and Star Lift: Stack Tower Game are on Google Play for Android. Block Bloom is in testing and comes to Android next.`,
  },
  {
    q: 'Where can I play SigmaKraft Studios games?',
    a: 'Open the page of a game and press Play. It opens on GamePix and runs in your browser on a phone, tablet or computer, with nothing to download. Fourteen of our games are on Roblox, for players aged 16 and over for now. Our Android games Color Sort and Star Lift are on Google Play.',
  },
  {
    q: 'Are SigmaKraft Studios games free to play?',
    a: 'Yes. Our games are free to play. Ads pay for the browser and Android games: the browser games can show an ad at a break in the game, and reward videos are always your choice.',
  },
  {
    q: 'Do I need an account to play?',
    a: 'Not for our browser and Android games. Your progress stays on your own device or in your browser. Only the Roblox versions need a Roblox account, and Roblox saves your progress there.',
  },
  {
    q: 'Does SigmaKraft Studios collect my personal data?',
    a: 'We do not collect personal information about you ourselves. Our browser and Android games show ads through third-party ad services, which collect certain device or technical information to serve and measure those ads. The Privacy Policy explains this in full.',
  },
  {
    q: 'Which platforms are SigmaKraft Studios games available on?',
    a: 'Our games run in web browsers, on Android and on Roblox.',
  },
  {
    q: 'Does SigmaKraft Studios build games for clients?',
    a: 'No. We make and publish our own original games under our own name. We do not build games for clients or offer development services.',
  },
  {
    q: 'How can I contact SigmaKraft Studios?',
    a: `Email us at ${COMPANY.email} for feedback, questions or bug reports. We read everything.`,
  },
]
