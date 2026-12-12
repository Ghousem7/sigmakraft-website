import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { COMPANY } from './src/company.js'
import { ABOUT_TEXT, FAQ, GAMES, SITE } from './src/content.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Search engines and AI answer engines that do not run JavaScript would
// otherwise see an empty page. This adds metadata, structured data and a
// plain-HTML copy of the main content, all built from src/content.js.
// The copy is display:none so browsers never flash it before React mounts;
// crawlers read the raw HTML and do not run CSS, so they still see it.
function seo() {
  const org = {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    ...(COMPANY.legalName ? { legalName: COMPANY.legalName } : {}),
    url: `${SITE.url}/`,
    logo: `${SITE.url}${SITE.image}`,
    description: ABOUT_TEXT,
    email: COMPANY.email,
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: COMPANY.email },
  }
  const graph = [
    org,
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, description: SITE.description, inLanguage: 'en', publisher: { '@id': org['@id'] } },
    ...GAMES.map((g) => ({
      '@type': 'VideoGame',
      name: g.name,
      gamePlatform: g.platform,
      genre: g.genre,
      publisher: { '@id': org['@id'] },
      author: { '@id': org['@id'] },
    })),
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      mainEntity: FAQ.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')

  const fallback = `
      <div style="display:none">
        <h1>${esc(SITE.name)}: independent game company</h1>
        <p>${esc(ABOUT_TEXT)}</p>
        <h2>Our games</h2>
        <ul>${GAMES.map((g) => `<li>${esc(g.name)} (${esc(g.platform)})</li>`).join('')}</ul>
        <h2>Frequently asked questions</h2>
        ${FAQ.map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n        ')}
        <p><a href="/legal/privacy-policy.html">Privacy Policy</a> · <a href="/legal/terms-and-conditions.html">Terms &amp; Conditions</a> · <a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a></p>
      </div>
    `

  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' })
  return {
    name: 'sigmakraft-seo',
    transformIndexHtml(html) {
      return {
        html: html
          .replace(/<title>.*?<\/title>/s, `<title>${esc(SITE.title)}</title>`)
          .replace('<div id="root"></div>', `<div id="root">${fallback}</div>`),
        tags: [
          meta({ name: 'description', content: SITE.description }),
          meta({ name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' }),
          { tag: 'link', attrs: { rel: 'canonical', href: `${SITE.url}/` }, injectTo: 'head' },
          meta({ property: 'og:type', content: 'website' }),
          meta({ property: 'og:site_name', content: SITE.name }),
          meta({ property: 'og:title', content: SITE.title }),
          meta({ property: 'og:description', content: SITE.description }),
          meta({ property: 'og:url', content: `${SITE.url}/` }),
          meta({ property: 'og:image', content: `${SITE.url}${SITE.image}` }),
          meta({ property: 'og:image:alt', content: 'SigmaKraft Studios logo' }),
          meta({ property: 'og:locale', content: 'en_IN' }),
          meta({ name: 'twitter:card', content: 'summary' }),
          meta({ name: 'twitter:title', content: SITE.title }),
          meta({ name: 'twitter:description', content: SITE.description }),
          meta({ name: 'twitter:image', content: `${SITE.url}${SITE.image}` }),
          { tag: 'script', attrs: { type: 'application/ld+json' }, children: jsonLd, injectTo: 'head' },
        ],
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seo()],
})
