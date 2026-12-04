/**
 * [INPUT]: 依赖 ./blog-content.js 的 readArticles、parseArticle；依赖 src/content/metadata.js 的 normalizeSiteUrl；依赖 vite 的 loadEnv
 * [OUTPUT]: 导出 verifyBuild({ directory, contentDirectory, origin })；直接运行时验收 dist
 * [POS]: scripts 中的产物验收。页面与旧地址清单在此手写，不从路由表推导：验收方不信任被验对象。检查单个 h1、元数据、草稿泄漏、站内链接与锚点、sitemap 与 robots。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve, relative, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'
import { readArticles, parseArticle } from './blog-content.js'
import { normalizeSiteUrl } from '../src/content/metadata.js'

const escape = value =>
  String(value).replace(
    /[&<>"']/g,
    char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  )
const walk = directory =>
  readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory() ? walk(path) : [path]
  })
const attributes = tag =>
  Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]))

export function verifyBuild({
  directory = 'dist',
  contentDirectory = 'src/content/writing',
  origin = '',
} = {}) {
  const root = resolve(directory)
  const posts = readArticles(resolve(contentDirectory))
  const publicPaths = [
    '/',
    '/about',
    '/projects',
    '/photography',
    '/writing',
    '/contact',
    ...posts.map(post => `/writing/${post.slug}`),
  ]
  const fileFor = path => resolve(root, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
  const pages = new Map()
  for (const file of walk(root).filter(file => file.endsWith('.html'))) {
    pages.set(file, readFileSync(file, 'utf8'))
  }
  const legacyPaths = [
    '/blog',
    '/works',
    '/photoindex',
    '/3d-modelling',
    '/videoindex',
    '/subscribe',
    ...posts.filter(post => post.legacyId).map(post => `/blog/${post.legacyId}`),
    ...posts.map(post => `/articles/${post.slug}`),
  ]
  for (const path of legacyPaths)
    assert.ok(pages.has(fileFor(path)), `Missing legacy entry: ${path}`)
  for (const path of [...publicPaths, '/404']) {
    const html = pages.get(fileFor(path))
    assert.ok(html, `Missing static page: ${path}`)
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${path}: expected one h1`)
    assert.match(html, /<main[\s>]/, `${path}: missing main content`)
    assert.equal((html.match(/<title>/g) || []).length, 1, `${path}: title count`)
    assert.match(html, /<title>[^<]+ · Wayne<\/title>/, `${path}: missing page title`)
    assert.ok(html.includes(`data-page="${path}"`), `${path}: wrong hydration path`)
    const meta = [...html.matchAll(/<meta\s[^>]*>/g)].map(match => attributes(match[0]))
    const value = key => meta.filter(tag => (tag.name || tag.property) === key)
    for (const key of [
      'description',
      'robots',
      'og:title',
      'og:description',
      'og:type',
      'twitter:card',
    ]) {
      assert.equal(value(key).length, 1, `${path}: duplicate or missing ${key}`)
      assert.ok(value(key)[0].content, `${path}: empty ${key}`)
    }
    const indexed = Boolean(origin) && path !== '/404'
    assert.equal(
      value('robots')[0].content,
      indexed ? 'index,follow' : 'noindex,follow',
      `${path}: robots`
    )
    const canonical = [...html.matchAll(/<link\s[^>]*>/g)]
      .map(match => attributes(match[0]))
      .filter(tag => tag.rel === 'canonical')
    assert.equal(canonical.length, indexed ? 1 : 0, `${path}: canonical count`)
    if (indexed) assert.equal(canonical[0].href, escape(new URL(path, origin).href))
    assert.equal(value('og:image').length, origin ? 1 : 0, `${path}: share image`)
  }
  for (const post of posts) {
    assert.ok(
      pages.get(fileFor(`/writing/${post.slug}`)).includes(post.html),
      `Missing article body: ${post.slug}`
    )
  }
  for (const name of readdirSync(contentDirectory).filter(name => name.endsWith('.md'))) {
    const post = parseArticle(readFileSync(resolve(contentDirectory, name), 'utf8'), name)
    if (post.draft)
      assert.ok(!existsSync(fileFor(`/writing/${post.slug}`)), `Draft page leaked: ${post.slug}`)
  }
  // Check actual output, including legacy aliases, rather than just source declarations.
  for (const [file, html] of pages) {
    const relativePath = relative(root, file).split(sep).join('/')
    const pagePath = relativePath === 'index.html' ? '/' : '/' + relativePath.replace(/\.html$/, '')
    assert.doesNotMatch(
      html,
      /<!--metadata:start-->|<div id="app"><\/div>/,
      `${pagePath}: unrendered template`
    )
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
    assert.equal(new Set(ids).size, ids.length, `${pagePath}: duplicate element IDs`)
    for (const match of html.matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
      const href = match[1].replaceAll('&amp;', '&')
      if (/^(?:https?:|mailto:|data:)/.test(href) || href.startsWith('//')) continue
      const url = new URL(href, `https://local.invalid${pagePath}`)
      const pathname = decodeURIComponent(url.pathname)
      const asset = resolve(root, '.' + pathname)
      assert.ok(asset.startsWith(root + sep) || asset === root, `${pagePath}: path escapes output`)
      const target = pages.has(fileFor(pathname)) ? fileFor(pathname) : asset
      assert.ok(existsSync(target), `${pagePath}: broken reference ${href}`)
      if (url.hash && pages.has(target)) {
        const id = escape(decodeURIComponent(url.hash.slice(1)))
        assert.ok(pages.get(target).includes(`id="${id}"`), `${pagePath}: missing anchor ${href}`)
      }
    }
  }
  const sitemapPath = resolve(root, 'sitemap.xml')
  assert.equal(existsSync(sitemapPath), Boolean(origin), 'Sitemap must match domain configuration')
  const robots = readFileSync(resolve(root, 'robots.txt'), 'utf8')
  assert.match(
    robots,
    /^User-agent: \*\nAllow: \/\n/,
    'robots.txt must allow fetching page directives'
  )
  if (origin) {
    const sitemap = readFileSync(sitemapPath, 'utf8')
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]).sort()
    assert.deepEqual(urls, publicPaths.map(path => escape(new URL(path, origin).href)).sort())
    assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`))
  } else assert.ok(!robots.includes('Sitemap:'))
  return { publicPages: publicPaths.length, htmlFiles: pages.size }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const env = loadEnv('production', process.cwd(), 'VITE_SITE_URL')
  const origin = normalizeSiteUrl(process.env.VITE_SITE_URL ?? env.VITE_SITE_URL ?? '')
  const result = verifyBuild({ origin })
  console.log(
    `Verified ${result.publicPages} public pages and ${result.htmlFiles} HTML files: content, metadata, links, anchors and sitemap.`
  )
}
