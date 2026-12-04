/**
 * [INPUT]: 依赖 scripts/verify-build.js 的 verifyBuild；读取已构建的 dist
 * [OUTPUT]: 无导出。node:test 用例
 * [POS]: tests/build 中的故障注入测试。复制真实 dist 到临时目录后破坏它，证明 verifyBuild 会拦截。必须在 npm run build 之后运行，由 verify:build 调用。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadEnv } from 'vite'
import { verifyBuild } from '../../scripts/verify-build.js'
import { normalizeSiteUrl } from '../../src/content/metadata.js'

const origin = normalizeSiteUrl(
  process.env.VITE_SITE_URL ??
    loadEnv('production', process.cwd(), 'VITE_SITE_URL').VITE_SITE_URL ??
    ''
)

// Corrupt copies of real generated output. Never mutate the user's preview build.
const fixture = run => {
  const directory = mkdtempSync(join(tmpdir(), 'personal-site-output-test-'))
  try {
    const output = join(directory, 'dist')
    const content = join(directory, 'writing')
    cpSync('dist', output, { recursive: true })
    cpSync('src/content/writing', content, { recursive: true })
    const verify = () => verifyBuild({ directory: output, contentDirectory: content, origin })
    verify()
    run({ output, content, verify })
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
}

test('output validation rejects a missing page and missing article body', () =>
  fixture(({ output, verify }) => {
    const file = join(output, 'writing/openflow.html')
    const html = readFileSync(file, 'utf8')
    rmSync(file)
    assert.throws(verify, /Missing static page/)
    writeFileSync(
      file,
      html.replace(/<div class="prose">[\s\S]*?<\/div>/, '<div class="prose"></div>')
    )
    assert.throws(verify, /Missing article body/)
  }))

test('output validation rejects broken resources, missing anchors and duplicate metadata', () =>
  fixture(({ output, verify }) => {
    const file = join(output, 'index.html')
    const html = readFileSync(file, 'utf8')
    writeFileSync(file, html.replace('</main>', '<img src="/images/missing.webp"></main>'))
    assert.throws(verify, /broken reference/)
    writeFileSync(
      file,
      html.replace('</main>', '<a href="/writing/openflow#missing-section">Broken</a></main>')
    )
    assert.throws(verify, /missing anchor/)
    writeFileSync(
      file,
      html.replace('</head>', '<meta name="robots" content="index,follow"></head>')
    )
    assert.throws(verify, /duplicate or missing robots/)
  }))

test('output validation rejects accidentally emitted draft pages', () =>
  fixture(({ output, content, verify }) => {
    const source = readFileSync(join(content, 'personal-site.md'), 'utf8')
      .replace("slug: 'personal-site'", "slug: 'private-draft-canary'")
      .replace('draft: false', 'draft: true')
    writeFileSync(join(content, 'private-draft-canary.md'), source)
    writeFileSync(
      join(output, 'writing/private-draft-canary.html'),
      readFileSync(join(output, 'writing/personal-site.html'))
    )
    assert.throws(verify, /Draft page leaked/)
  }))
