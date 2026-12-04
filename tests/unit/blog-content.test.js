/**
 * [INPUT]: 依赖 scripts/blog-content.js 的 parseArticle、readArticles
 * [OUTPUT]: 无导出。node:test 用例
 * [POS]: tests/unit 中文章管线的测试：front matter 校验、XSS 防护、图片越界、草稿排除、排序、slug 去重、锚点稳定。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, rmSync, readFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArticle, readArticles } from '../../scripts/blog-content.js'

const source = (overrides = {}, body = '## 正文\n\n这是一篇文章。') => {
  const metadata = {
    title: '文章',
    slug: 'example',
    date: '2024-12-20',
    summary: '摘要',
    category: '开发',
    tags: ['Vue'],
    draft: false,
    ...overrides,
  }
  return `---\n${Object.entries(metadata)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join('\n')}\n---\n${body}`
}

test('renders Markdown without executing embedded HTML or JavaScript links', () => {
  const post = parseArticle(
    source(
      {},
      '## 标题\n\n<script>alert(1)</script>\n\n[危险](javascript:alert(1))\n\n![图片](/images/projects/openflow.webp)'
    ),
    'test.md'
  )
  assert.match(post.html, /<h2 id="section-标题">标题<\/h2>/)
  assert.doesNotMatch(post.html, /<script>|href="javascript:/)
  assert.match(post.html, /loading="lazy"/)
  assert.match(post.html, /width="1500" height="940"/)
})

test('missing or escaping local article images fail with an actionable filename', () => {
  assert.throws(
    () => parseArticle(source({}, '![图片](/images/missing.webp)'), 'broken-image.md'),
    /broken-image.md: 无法读取图片/
  )
  assert.throws(
    () => parseArticle(source({}, '![图片](/images/../../package.json)'), 'escape.md'),
    /escape.md: 图片路径超出 public/
  )
})

test('rejects bad dates, missing draft state, unsafe slugs and empty content', () => {
  for (const patch of [
    { date: '2024-02-30' },
    { slug: '../private' },
    { title: '' },
    { draft: 'false' },
    { tags: 'Vue' },
  ]) {
    assert.throws(() => parseArticle(source(patch), 'invalid.md'))
  }
  assert.throws(() => parseArticle(source({}, ''), 'empty.md'))
})

test('drafts are excluded, posts are sorted and duplicate URLs fail the build', () => {
  const dir = mkdtempSync(join(tmpdir(), 'personal-site-content-test-'))
  try {
    writeFileSync(join(dir, 'a.md'), source({ slug: 'older', date: '2024-01-01' }))
    writeFileSync(join(dir, 'b.md'), source({ slug: 'newer' }))
    writeFileSync(join(dir, 'c.md'), source({ slug: 'private', draft: true }))
    assert.deepEqual(
      readArticles(dir).map(post => post.slug),
      ['newer', 'older']
    )
    writeFileSync(join(dir, 'd.md'), source({ slug: 'newer' }))
    assert.throws(() => readArticles(dir), /slug 重复/)
    writeFileSync(join(dir, 'd.md'), source({ slug: 'other', legacyId: 6 }))
    writeFileSync(join(dir, 'a.md'), source({ slug: 'older', legacyId: 6 }))
    assert.throws(() => readArticles(dir), /legacyId 重复/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('migrated articles and all portfolio media remain available', () => {
  const posts = readArticles(resolve('src/content/writing'))
  assert.deepEqual(
    posts
      .map(post => post.slug)
      .filter(slug => ['trail-log', '3d-modeling-journey', 'web3d'].includes(slug)),
    ['trail-log', '3d-modeling-journey', 'web3d']
  )
  assert.equal(posts.find(post => post.legacyId === 6)?.slug, 'trail-log')
  assert.equal(posts.find(post => post.legacyId === 7)?.slug, '3d-modeling-journey')
  const works = {
    photos: JSON.parse(readFileSync('src/content/photography.json', 'utf8')).photos,
    models: JSON.parse(readFileSync('src/content/visual-studies.json', 'utf8')),
  }
  assert.ok(works.photos.length >= 40)
  assert.ok(works.models.length >= 12)
  const modeling = posts.find(post => post.slug === '3d-modeling-journey')
  for (const work of [...works.photos, ...works.models]) {
    assert.ok(existsSync(resolve('public', work.image.slice(1))), work.image)
    if (work.video) assert.ok(existsSync(resolve('public', work.video.slice(1))), work.video)
  }
  for (const work of works.models) assert.ok(modeling.html.includes(work.title), work.title)
  assert.doesNotMatch(posts.map(post => post.html).join(''), /picsum|\{\{|YOUR_|\*\*/)
})

test('article headings have unique stable anchors and readable table of contents labels', () => {
  const post = parseArticle(
    source(
      {},
      '## 开始 **构建**\n\n正文\n\n## 开始 构建\n\n### 子标题\n\n## [参考](https://example.com) 与 `代码`'
    ),
    'headings.md'
  )
  assert.deepEqual(
    post.headings.map(heading => heading.id),
    ['section-开始-构建', 'section-开始-构建-2', 'section-参考-与-代码']
  )
  assert.equal(post.headings[0].text, '开始 构建')
  assert.match(post.html, /id="section-子标题"/)
  assert.equal(new Set([...post.html.matchAll(/id="([^"]+)"/g)].map(match => match[1])).size, 4)
})
