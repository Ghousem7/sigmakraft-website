// Run after each publish: tells Bing and other IndexNow search engines which
// pages are new. Google does not use IndexNow (use Search Console there).
import { readFileSync } from 'node:fs'
const key = 'da8523c458bc4340b9ec406ba562ce5f' // public by design: /<key>.txt on the site
const urlList = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(urlList[0]).host, key, urlList }),
})
console.log(res.status, res.statusText, urlList.length, 'pages')
