/**
 * [INPUT]: 依赖 src/content 的 projects、site、JSON 数据；依赖 scripts/blog-content.js；依赖 image-size
 * [OUTPUT]: 无导出。node:test 用例
 * [POS]: tests/unit 中内容完整性的测试：链接与媒体存在、id 唯一、public 只含 webp/mp4 且每个文件都被引用（favicon.svg 与 Cloudflare 规则文件除外）、now.project 有效。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { projects, projectStage, stackTone } from '../../src/content/projects.ts'
import { site } from '../../src/content/site.ts'
import { readArticles } from '../../scripts/blog-content.js'
import { imageSize } from 'image-size'

const photos = JSON.parse(readFileSync('src/content/photography.json', 'utf8'))
const studies = JSON.parse(readFileSync('src/content/visual-studies.json', 'utf8'))
const articles = readArticles(resolve('src/content/writing'))
const routes = new Set([
  '/',
  '/about',
  '/projects',
  '/photography',
  '/writing',
  '/contact',
  ...articles.map(post => `/writing/${post.slug}`),
])

function checkLocal(url) {
  if (!url.startsWith('/')) return
  const path = decodeURIComponent(url.split('#')[0].split('?')[0])
  if (routes.has(path)) return
  assert.ok(existsSync(resolve('public', path.slice(1))), `Broken local content URL: ${url}`)
}

test('all content links and media resolve, with unique project and work identifiers', () => {
  for (const list of [projects, photos.photos, studies]) {
    assert.equal(new Set(list.map(item => item.id)).size, list.length)
  }
  assert.ok(projects.filter(project => project.featured).length >= 3)
  for (const project of projects) {
    assert.ok(project.name && project.description && project.status && project.stack.length)
    if (project.cover) {
      const { width, height } = imageSize(readFileSync(resolve('public', project.cover.slice(1))))
      assert.equal(project.coverWidth, width, `${project.id}: incorrect cover width`)
      assert.equal(project.coverHeight, height, `${project.id}: incorrect cover height`)
    }
    for (const url of [project.github, project.website, project.writing, project.cover].filter(
      Boolean
    )) {
      if (url.startsWith('/')) checkLocal(url)
      else assert.equal(new URL(url).protocol, 'https:')
    }
  }
  for (const work of [...photos.photos, ...studies]) {
    checkLocal(work.image)
    if (work.video) checkLocal(work.video)
  }
  checkLocal(photos.hero)
  checkLocal(site.portrait)
  for (const post of articles) {
    for (const match of post.html.matchAll(/(?:src|href)="([^"]+)"/g)) checkLocal(match[1])
  }
  assert.equal(site.github, 'https://github.com/mxwayne')
  assert.match(site.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/)
})

test('web media is optimized and every public asset is used by site content', () => {
  const referenced =
    JSON.stringify([site, projects, photos, studies]) + articles.map(post => post.html).join('')
  const visit = directory =>
    readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
      const path = `${directory}/${entry.name}`
      return entry.isDirectory() ? visit(path) : [path]
    })
  // 站点图标与 Cloudflare 托管规则文件不是内容媒体，不受格式与引用约束
  const exempt = ['public/favicon.svg', 'public/_headers', 'public/_redirects']
  for (const path of visit('public')) {
    if (exempt.includes(path)) continue
    assert.match(path, /\.(webp|mp4)$/)
    assert.ok(referenced.includes(path.slice('public'.length)), `Unused public asset: ${path}`)
  }
})

test('project tags and generated covers resolve, and the home "now" line points at a project', () => {
  const stages = new Set(projects.map(projectStage))
  for (const stage of ['active', 'in-use', 'building']) assert.ok(stages.has(stage), stage)
  assert.equal(projectStage({ status: '持续开发' }), 'active')
  assert.equal(projectStage({ status: '团队内网使用' }), 'in-use')
  assert.equal(projectStage({ status: '早期开发 · V0.2' }), 'building')
  assert.equal(projectStage({ status: '作品集' }), 'archived')
  for (const project of projects.filter(project => !project.cover)) {
    assert.notEqual(
      stackTone(project),
      'slate',
      `${project.id}: no stack color for generated cover`
    )
  }
  assert.ok(
    projects.some(project => project.id === site.now.project),
    'site.now.project is unknown'
  )
  assert.ok(site.now.text)
})
