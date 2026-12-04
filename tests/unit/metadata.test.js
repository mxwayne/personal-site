/**
 * [INPUT]: 依赖 src/content/metadata.js 的 normalizeSiteUrl、pageMetadata
 * [OUTPUT]: 无导出。node:test 用例
 * [POS]: tests/unit 中元数据的测试：覆盖域名为空与已配置两个分支，以及 VITE_SITE_URL 的格式校验。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalizeSiteUrl, pageMetadata } from '../../src/content/metadata.js'

const route = { path: '/writing/example', name: 'article', meta: {} }
const post = {
  title: '文章标题',
  summary: '文章摘要',
  date: '2026-09-19',
  cover: '/images/projects/openflow.webp',
}
const tag = (metadata, key) =>
  metadata.tags.find(tag => (tag.name || tag.property) === key)?.content

test('unconfigured domain never invents canonical links or enables indexing', () => {
  const metadata = pageMetadata(route, post, '')
  assert.equal(tag(metadata, 'robots'), 'noindex,follow')
  assert.equal(tag(metadata, 'og:title'), '文章标题 · Wayne')
  assert.equal(tag(metadata, 'og:description'), '文章摘要')
  assert.equal(tag(metadata, 'og:image'), undefined)
  assert.equal(metadata.canonical, '')
})

test('configured domain creates route-specific share URLs and keeps 404 pages unindexed', () => {
  const metadata = pageMetadata(route, post, 'https://example.com')
  assert.equal(metadata.canonical, 'https://example.com/writing/example')
  assert.equal(tag(metadata, 'og:image'), 'https://example.com/images/projects/openflow.webp')
  assert.equal(tag(metadata, 'robots'), 'index,follow')
  const missing = pageMetadata(
    { path: '/missing', name: 'not-found', meta: { noindex: true } },
    undefined,
    'https://example.com'
  )
  assert.equal(missing.canonical, '')
  assert.equal(tag(missing, 'robots'), 'noindex,follow')
  assert.equal(tag(missing, 'article:published_time'), undefined)
})

test('site URL accepts HTTPS roots and rejects ambiguous or credential-bearing values', () => {
  assert.equal(normalizeSiteUrl(''), '')
  assert.equal(normalizeSiteUrl('https://example.com/'), 'https://example.com')
  for (const value of [
    'http://example.com',
    'https://user:password@example.com',
    'https://example.com/path',
    'https://example.com?x=1',
    'https://example.com/#part',
    'javascript:alert(1)',
  ]) {
    assert.throws(() => normalizeSiteUrl(value))
  }
})
