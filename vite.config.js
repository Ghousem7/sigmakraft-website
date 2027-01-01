import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { COMPANY } from './src/company.js'
import { ABOUT_TEXT, FAQ, GAMES, ORG, SITE } from './src/content.js'
import { esc, gamePage, gameSchema, ld } from './src/gamePage.js'
import { ALL_GAMES, APPS, PLATFORMS, ROBLOX_GAMES, WEB_GAMES } from './src/games.js'
import { SITE_PAGES } from './src/sitePages.js'

// Search engines and AI answer engines that do not run JavaScript would
// otherwise see an empty page. This adds metadata, structured data and a
// plain-HTML copy of the main content, all built from src/content.js.
// The copy is display:none so browsers never flash it before React mounts;
// crawlers read the raw HTML and do not run CSS, so they still see it.
function seo() {
  const org = ORG
  const graph = [
    org,
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, alternateName: ORG.alternateName, description: SITE.description, inLanguage: 'en', publisher: { '@id': org['@id'] } },
    ...ALL_GAMES.map((g) => gameSchema(g, org['@id'])),
    {
      '@type': 'ItemList',
      name: 'Games by SigmaKraft Studios',
      itemListElement: ALL_GAMES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: `${SITE.url}${g.page}` })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]
  const jsonLd = ld(graph)

  const fallback = `
      <div style="display:none">
        <h1>${esc(SITE.name)}: independent game company</h1>
        <p>${esc(ABOUT_TEXT)}</p>
        <p><a href="/games/">All games</a> · <a href="/about/">About SigmaKraft Studios</a></p>
        <h2>Our games</h2>
        ${WEB_GAMES.map((g) => `<h3><a href="${g.page}">${esc(g.name)}</a></h3><p>${esc(g.intro)} <a href="${g.play}">Play ${esc(g.name)} on GamePix</a></p>`).join('\n        ')}
        ${ROBLOX_GAMES.map((g) => `<h3><a href="${g.page}">${esc(g.name)}</a></h3><p>${esc(g.intro)} <a href="${g.play}">Play ${esc(g.name)} on Roblox</a></p>`).join('')}
        ${APPS.map((g) => `<h3><a href="${g.page}">${esc(g.name)}</a></h3><p>${esc(g.intro)} <a href="${g.play}">Get ${esc(g.short)} on Google Play</a></p>`).join('')}
        <ul>${GAMES.map((g) => `<li>${esc(g.name)} (${esc(g.platform)})</li>`).join('')}</ul>
        <h2>Frequently asked questions</h2>
        ${FAQ.map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n        ')}
        <p><a href="/legal/privacy-policy.html">Privacy Policy</a> · <a href="/legal/terms-and-conditions.html">Terms &amp; Conditions</a> · <a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a></p>
      </div>
    `

  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
  return {
    name: 'sigmakraft-seo',
    transformIndexHtml(html, { bundle = {} }) {
      // Start fetching the 3D world and the fonts together with the page.
      const early = Object.values(bundle).flatMap((f) => {
        if (f.type === 'chunk' && ['world', 'stage'].includes(f.name)) return [{ tag: 'link', attrs: { rel: 'modulepreload', href: `/${f.fileName}` }, injectTo: 'head' }]
        if (/(bagel-fat-one-latin|onest-latin-wght).*woff2$/.test(f.fileName)) return [{ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f.fileName}`, crossorigin: '' }, injectTo: 'head' }]
        if (/room.*bin$/.test(f.fileName)) return [{ tag: 'link', attrs: { rel: 'preload', as: 'fetch', href: `/${f.fileName}`, crossorigin: '' }, injectTo: 'head' }]
        return []
      })
      return {
        html: html
          .replace(/<title>.*?<\/title>/s, `<title>${esc(SITE.title)}</title>`)
          .replace('<div id="root"></div>', `<div id="root">${fallback}</div>`),
        tags: [
          ...early,
          meta({ name: 'description', content: SITE.description }),
          meta({ name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }),
          { tag: 'link', attrs: { rel: 'canonical', href: `${SITE.url}/` }, injectTo: 'head' },
          meta({ property: 'og:type', content: 'website' }),
          meta({ property: 'og:site_name', content: SITE.name }),
          meta({ property: 'og:title', content: SITE.title }),
          meta({ property: 'og:description', content: SITE.description }),
          meta({ property: 'og:url', content: `${SITE.url}/` }),
          meta({ property: 'og:image', content: `${SITE.url}${SITE.share}` }),
          meta({ property: 'og:image:width', content: '1200' }),
          meta({ property: 'og:image:height', content: '630' }),
          meta({ property: 'og:image:alt', content: 'The SigmaKraft mascot driving a toy car through a 3D world of games' }),
          meta({ property: 'og:locale', content: 'en_IN' }),
          meta({ name: 'twitter:card', content: 'summary_large_image' }),
          meta({ name: 'twitter:title', content: SITE.title }),
          meta({ name: 'twitter:description', content: SITE.description }),
          meta({ name: 'twitter:image', content: `${SITE.url}${SITE.share}` }),
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: jsonLd, injectTo: 'head' },
        ],
      }
    },
  }
}

// One page per game, plus the sitemap and llms.txt, so they never fall out of step.
function gamePages() {
  return {
    name: 'sigmakraft-game-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const own = SITE_PAGES.find((x) => x.path === req.url.split('?')[0].replace(/\/?$/, x.path.endsWith('/') ? '/' : ''))
        if (own) {
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          return res.end(own.html().replace('%CSS%', '/src/index.css?direct'))
        }
        const g = ALL_GAMES.find((x) => req.url.split('?')[0].replace(/\/?$/, '/') === x.page)
        if (!g) return next()
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(gamePage(g, '/src/index.css?direct', '/src/three/mount.js'))
      })
    },
    generateBundle(_, bundle) {
      const css = Object.keys(bundle).find((f) => f.endsWith('.css'))
      const toy = Object.values(bundle).find((f) => f.isEntry && f.name === 'toy').fileName
      const add = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      ALL_GAMES.forEach((g) => add(`${g.page.slice(1)}index.html`, gamePage(g, `/${css}`, `/${toy}`)))
      SITE_PAGES.forEach((p) => add(p.file, p.html().replace('%CSS%', `/${css}`)))
      const abs = (p) => `${SITE.url}${p}`
      const picture = (p) => `<image:image><image:loc>${abs(p)}</image:loc></image:image>`
      const entry = (p, extra = '', day = SITE.updated) => `  <url><loc>${abs(p)}</loc><lastmod>${day}</lastmod>${extra}</url>`
      const media = (g) => [g.img('cover.jpg'), ...(g.app ? g.screens.map((_, i) => g.img(`screen-${i + 1}.jpg`)) : [2, 3].map((n) => g.img(`shot-${n}.jpg`)))].map(picture).join('')
        + (g.app ? '' : `<video:video><video:thumbnail_loc>${abs(g.img('cover.jpg'))}</video:thumbnail_loc><video:title>${esc(g.name)} gameplay</video:title><video:description>${esc(g.desc)}</video:description><video:content_loc>${abs(g.img('gameplay.mp4'))}</video:content_loc></video:video>`)
      const urls = [
        entry('/', picture(SITE.share)),
        ...SITE_PAGES.filter((p) => !p.hidden).map((p) => entry(p.path, '', p.updated || (p.path === '/about/' ? '2027-01-01' : undefined))),
        ...ALL_GAMES.map((g) => entry(g.page, media(g), g.updated || SITE.updated)),
        entry('/legal/privacy-policy.html', '', '2027-01-01'),
        entry('/legal/terms-and-conditions.html', '', '2026-12-17'),
      ]
      add('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls.join('\n')}\n</urlset>\n`)
      add('llms.txt', `# ${SITE.name}\n\n> ${ABOUT_TEXT}\n\n- [All games](${SITE.url}/games/)\n- [About the studio](${SITE.url}/about/)\n\n## Free browser games\n\n${WEB_GAMES.map((g) => `- [${g.name}](${SITE.url}${g.page}): ${g.intro} Play: ${g.play}${g.roblox ? ` Roblox: ${g.roblox}` : ''}`).join('\n')}\n\n## Where to play\n\n${PLATFORMS.map((p) => `- ${p.name}: ${p.games.map((g) => g.name).join(', ')}. ${p.how}`).join('\n')}\n\n## Roblox games\n\n${ROBLOX_GAMES.map((g) => `- [${g.name}](${SITE.url}${g.page}): ${g.intro} Play: ${g.play}`).join('\n')}\n\n## Android games\n\n${APPS.map((g) => `- [${g.name}](${SITE.url}${g.page}): ${g.intro} Google Play: ${g.play}`).join('\n')}\n\n## More Android games\n\n${GAMES.map((g) => `- ${g.name} (${g.platform}, ${g.genre})${g.play ? ` ${g.play}` : ''}`).join('\n')}\n\n## Questions and answers\n\n${FAQ.map(({ q, a }) => `- ${q} ${a}`).join('\n')}\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo(), gamePages()],
  build: {
    // three.js is one big library; it loads after the page itself.
    chunkSizeWarningLimit: 800,
    rolldownOptions: { input: { main: 'index.html', toy: 'src/three/mount.js' } },
  },
})
