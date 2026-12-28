/**
 * After a build, writes one HTML file per page with its own title, description
 * and share tags. WhatsApp and social previews do not run JavaScript, so they
 * need these in the HTML itself.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { seo } from '../src/config/seo.js'
import { site } from '../src/config/site.js'
import { projects } from '../src/data/projects.js'

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const template = await readFile('dist/index.html', 'utf8')

const pages = {
  ...seo,
  ...Object.fromEntries(
    projects.map(({ slug, title, description }) => [
      `/portfolio/${slug}`,
      { title: `${title} | ${site.name}`, description },
    ]),
  ),
}

for (const [route, { title, description }] of Object.entries(pages)) {
  let html = template
    .replace(/<title>.*?<\/title>/s, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, tag) => tag + escape(description))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, tag) => tag + escape(title))

  if (site.url) {
    html = html
      .replace('content="/images/social-share.jpg"', `content="${site.url}/images/social-share.jpg"`)
      .replace('</head>', `  <link rel="canonical" href="${site.url}${route}" />\n    <meta property="og:url" content="${site.url}${route}" />\n  </head>`)
  }

  const file = path.join('dist', route === '/' ? 'index.html' : `${route}.html`)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

if (site.url) {
  const urls = Object.keys(pages).map((route) => `  <url><loc>${site.url}${route}</loc></url>`)
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )
}
console.log(`Wrote metadata for ${Object.keys(pages).length} pages.`)
