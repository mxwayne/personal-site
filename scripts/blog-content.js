/**
 * [INPUT]: 依赖 gray-matter 解析 front matter；依赖 markdown-it 渲染正文；依赖 image-size 读取图片尺寸
 * [OUTPUT]: 导出 parseArticle、readArticles、blogContentPlugin
 * [POS]: scripts 中文章管线的唯一实现。校验 front matter，禁用原始 HTML，为标题生成 section-* 锚点，为 /images/ 图片写入宽高。Vite 插件把结果暴露为 virtual:blog-posts；dev 下 .md 变化触发整页刷新。verify-build.js 与单元测试直接调用本文件。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'
import { imageSize } from 'image-size'

// Only repository-authored Markdown enters this renderer. Raw HTML is disabled.
const markdown = new MarkdownIt({ html: false, linkify: true })
const imageRule = markdown.renderer.rules.image
markdown.renderer.rules.image = (tokens, index, options, env, renderer) => {
  const token = tokens[index]
  token.attrSet('loading', 'lazy')
  token.attrSet('decoding', 'async')
  const src = token.attrGet('src')
  if (src.startsWith('/images/')) {
    const root = resolve(env.publicDirectory)
    const path = resolve(root, decodeURIComponent(src.split(/[?#]/)[0]).slice(1))
    if (!path.startsWith(root + '/')) throw new Error(`${env.filename}: 图片路径超出 public`)
    try {
      const { width, height } = imageSize(readFileSync(path))
      if (!width || !height) throw new Error('图片尺寸无效')
      token.attrSet('width', String(width))
      token.attrSet('height', String(height))
    } catch (error) {
      throw new Error(`${env.filename}: 无法读取图片 ${src}`, { cause: error })
    }
  }
  return imageRule(tokens, index, options, env, renderer)
}

export function parseArticle(source, filename, publicDirectory = resolve('public')) {
  const { data, content } = matter(source)
  const fail = message => {
    throw new Error(`${filename}: ${message}`)
  }
  for (const field of ['title', 'slug', 'date', 'summary', 'category']) {
    if (typeof data[field] !== 'string' || !data[field].trim()) fail(`缺少有效的 ${field}`)
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) fail('slug 只能使用小写字母、数字和连字符')
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    Number.isNaN(Date.parse(data.date)) ||
    new Date(data.date).toISOString().slice(0, 10) !== data.date
  )
    fail('date 必须是有效的 YYYY-MM-DD 日期')
  if (typeof data.draft !== 'boolean') fail('必须明确设置 draft: true 或 false')
  if (!Array.isArray(data.tags) || data.tags.some(tag => typeof tag !== 'string'))
    fail('tags 必须是字符串数组')
  if (!content.trim()) fail('文章正文不能为空')
  if (data.legacyId !== undefined && (!Number.isInteger(data.legacyId) || data.legacyId < 1))
    fail('legacyId 必须是正整数')
  if (
    data.cover !== undefined &&
    (typeof data.cover !== 'string' || !data.cover.startsWith('/images/'))
  )
    fail('cover 必须指向 /images/ 下的本地图片')
  const tokens = markdown.parse(content, {})
  const headings = []
  const ids = new Set()
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]
    if (token.type !== 'heading_open') continue
    const inline = tokens[index + 1]
    const text =
      (inline.children || [])
        .filter(child => child.type === 'text' || child.type === 'code_inline')
        .map(child => child.content)
        .join('')
        .trim() || inline.content
    const base =
      'section-' +
      (text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-|-$/g, '') || 'heading')
    let id = base
    let suffix = 2
    while (ids.has(id)) id = `${base}-${suffix++}`
    ids.add(id)
    token.attrSet('id', id)
    if (token.tag === 'h2') headings.push({ id, text })
  }
  return {
    headings,
    title: data.title,
    slug: data.slug,
    date: data.date,
    summary: data.summary,
    category: data.category,
    tags: data.tags,
    draft: data.draft,
    legacyId: data.legacyId,
    cover: data.cover,
    readingMinutes: Math.max(1, Math.ceil(content.replace(/\s/g, '').length / 450)),
    html: markdown.renderer.render(tokens, markdown.options, { filename, publicDirectory }),
  }
}

export function readArticles(directory) {
  const articles = readdirSync(directory)
    .filter(name => name.endsWith('.md'))
    .map(name => parseArticle(readFileSync(resolve(directory, name), 'utf8'), name))
  for (const field of ['slug', 'legacyId']) {
    const values = articles.map(article => article[field]).filter(value => value !== undefined)
    if (new Set(values).size !== values.length) throw new Error(`文章 ${field} 重复`)
  }
  return articles.filter(article => !article.draft).sort((a, b) => b.date.localeCompare(a.date))
}

export function blogContentPlugin() {
  let directory
  const id = '\0virtual:blog-posts'
  return {
    name: 'blog-content',
    configResolved(config) {
      directory = resolve(config.root, 'src/content/writing')
    },
    resolveId(source) {
      if (source === 'virtual:blog-posts') return id
    },
    load(source) {
      if (source !== id) return
      for (const file of readdirSync(directory)) this.addWatchFile(resolve(directory, file))
      return `export default ${JSON.stringify(readArticles(directory))}`
    },
    configureServer(server) {
      server.watcher.add(directory)
      server.watcher.on('all', (event, file) => {
        if (
          !['add', 'change', 'unlink'].includes(event) ||
          !file.startsWith(directory + '/') ||
          !file.endsWith('.md')
        )
          return
        const module = server.moduleGraph.getModuleById(id)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      })
    },
  }
}
