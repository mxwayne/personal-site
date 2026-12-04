# tests/
> L2 | 父级: /CLAUDE.md

Node 内置 test runner（node:test），无测试框架依赖。
unit/ 不需要构建，由 npm test 运行；build/ 依赖 dist/，由 npm run verify:build 在构建后运行。

成员清单
unit/blog-content.test.js: 文章管线测试，front matter 校验、XSS 防护、图片越界、草稿排除、排序、slug 去重、锚点稳定
unit/metadata.test.js: 元数据测试，覆盖域名为空与已配置两个分支，以及 VITE_SITE_URL 格式校验
unit/site-content.test.js: 内容完整性测试，链接与媒体存在、id 唯一、public 只含 webp/mp4 且全部被引用（favicon.svg、_redirects、_headers 除外）、now.project 有效
build/verify-build.test.js: 故障注入测试，复制真实 dist 到临时目录后破坏，证明 verifyBuild 会拦截

约定
build/ 测试只修改临时副本，不修改用户的 dist。
CI 在 VITE_SITE_URL 为空与有值两个分支运行全部测试。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
