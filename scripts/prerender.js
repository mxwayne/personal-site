/**
 * [INPUT]: 依赖 vite 的 createServer、ssrLoadModule；依赖 src/entry-static.js；读取 dist/index.html 模板
 * [OUTPUT]: 无导出。写入 dist 下每个页面的 .html、dist/robots.txt；配置域名时写入 dist/sitemap.xml
 * [POS]: scripts 中 npm run build 的第二步，必须在 vite build 之后运行。以生产模式加载，避免开发期模板注释造成激活失配。替换 <!--metadata:start/end--> 与 <div id="app"></div>，并写入 data-page 供 main.ts 判断激活。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { createServer } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const escape = value =>
  String(value).replace(
    /[&<>"']/g,
    char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  )
// Match the client build: development-only template comments break hydration.
process.env.NODE_ENV = 'production'
const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})
try {
  const { render, publicPaths, legacyPaths, siteOrigin } =
    await server.ssrLoadModule('/src/entry-static.js')
  const template = await readFile('dist/index.html', 'utf8')
  for (const path of [...new Set([...publicPaths, ...legacyPaths, '/404'])]) {
    const page = await render(path)
    const head = [
      `<title>${escape(page.metadata.title)}</title>`,
      ...page.metadata.tags.map(
        tag =>
          `<meta data-page-meta ${Object.entries(tag)
            .map(([key, value]) => `${key}="${escape(value)}"`)
            .join(' ')}>`
      ),
    ]
    if (page.metadata.canonical)
      head.push(`<link rel="canonical" href="${escape(page.metadata.canonical)}">`)
    const html = template
      .replace(/<!--metadata:start-->[\s\S]*?<!--metadata:end-->/, () => head.join('\n'))
      .replace(
        '<div id="app"></div>',
        () => `<div id="app" data-page="${escape(page.path)}">${page.html}</div>`
      )
    const file = resolve('dist', path === '/' ? 'index.html' : `${path.slice(1)}.html`)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }
  if (siteOrigin) {
    const entries = publicPaths
      .map(path => `<url><loc>${escape(new URL(path, siteOrigin).href)}</loc></url>`)
      .join('\n')
    await writeFile(
      'dist/sitemap.xml',
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>\n`
    )
    await writeFile(
      'dist/robots.txt',
      `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`
    )
  } else {
    // Allow fetching so crawlers can see each page's noindex directive.
    await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n')
  }
  console.log(
    `Prerendered ${publicPaths.length} public pages; ${siteOrigin ? 'canonical and sitemap enabled' : 'domain unset: noindex, no canonical or sitemap'}.`
  )
} finally {
  await server.close()
}
