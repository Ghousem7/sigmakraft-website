// Plain-text site content shared by the page (App.jsx) and the build step
// (vite.config.js), which turns it into search-engine metadata, structured
// data and a no-JavaScript fallback. Edit text here and both stay in sync.
import { COMPANY } from './company.js'

export const SITE = {
  url: 'https://sigmakraft-website.vercel.app',
  name: COMPANY.brand,
  title: 'SigmaKraft Studios | Independent Game Company in India',
  description:
    'SigmaKraft Studios is an independent game company based in India that makes and publishes its own premium casual games for Android and the web, including Color Sort: Master Moves and Star Lift.',
  image: '/logo.jpeg',
}

export const ABOUT_TEXT =
  'SigmaKraft Studios is an independent game company based in India. We design, build and publish our own original games, dedicated to one idea: games should respect the player, with polished visuals, honest monetization, and gameplay that is genuinely worth your time.'

// Only games named in our published legal pages belong here.
export const GAMES = [
  { name: 'Color Sort: Master Moves', platform: 'Android', genre: 'Puzzle', audience: 'General audience' },
  { name: 'Star Lift', platform: 'Web browser', genre: 'Casual', audience: 'Ages 13 and older' },
]

export const FAQ = [
  {
    q: 'What is SigmaKraft Studios?',
    a: 'SigmaKraft Studios is an independent game company based in India. We design, build and publish our own original premium casual games for mobile and the web.',
  },
  {
    q: 'Which games has SigmaKraft Studios made?',
    a: 'Our games include Color Sort: Master Moves, a mobile game for Android, and Star Lift, a browser game played through web game platforms such as CrazyGames. We are growing our catalogue with new original titles.',
  },
  {
    q: 'Are SigmaKraft Studios games free to play?',
    a: 'Yes. Our games are free to play, with no forced ads interrupting you. Rewarded videos are always your choice.',
  },
  {
    q: 'Do I need an account to play?',
    a: 'No. There is no account or sign-up. Your progress stays on your own device or in your browser, and we do not run any servers that hold your data.',
  },
  {
    q: 'Does SigmaKraft Studios collect my personal data?',
    a: 'We do not collect personal information about you ourselves. Our games show ads through third-party ad services, which collect certain device or technical information to serve and measure those ads. The Privacy Policy explains this in full.',
  },
  {
    q: 'Which platforms are SigmaKraft Studios games available on?',
    a: 'Our games are made for Android and for web browsers.',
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
