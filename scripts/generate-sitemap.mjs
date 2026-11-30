import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const siteUrl = 'https://www.sabyasachiseal.com'

// Add every canonical, indexable page here. Redirects and 404s stay out.
const routes = [
  ['/', 'monthly', '1.0'],
  ['/projects', 'weekly', '0.8'],
  ['/skills', 'monthly', '0.8'],
  ['/blogs', 'weekly', '0.8'],
  ['/videos', 'weekly', '0.7'],
  ['/images', 'monthly', '0.6'],
  ['/playground', 'monthly', '0.8'],
  ['/playground/projects', 'monthly', '0.8'],
  ['/playground/career', 'monthly', '0.7'],
  ['/playground/community', 'monthly', '0.6'],
  ['/playground/agent-lab', 'monthly', '0.8'],
  ['/playground/surprises', 'monthly', '0.5'],
]

const lastmod = (() => {
  try {
    return (
      execFileSync('git', ['log', '-1', '--format=%cs'], {
        encoding: 'utf8',
      }).trim() || new Date().toISOString().slice(0, 10)
    )
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
})()

const urls = routes
  .map(
    ([path, changefreq, priority]) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')

writeFileSync(
  resolve('public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
)

console.log(`sitemap: ${routes.length} urls, lastmod ${lastmod}`)
