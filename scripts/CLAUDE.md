# scripts/
> L2 | 父级: /CLAUDE.md

构建期 Node 脚本。不进入浏览器包。
构建顺序：vite build（blog-content 插件提供文章）→ prerender.js 写 HTML → verify-build.js 验收。

成员清单
blog-content.js: 文章管线唯一实现，gray-matter 校验 front matter，markdown-it 渲染且禁用原始 HTML，生成 section-* 锚点，读取 /images/ 图片尺寸，Vite 插件暴露 virtual:blog-posts
prerender.js: vite build 之后运行，以生产模式 ssrLoadModule 加载 src/entry-static.js，写 dist/**/*.html、robots.txt，配置域名时写 sitemap.xml
verify-build.js: 产物验收，手写页面与旧地址清单，检查单 h1、元数据、草稿泄漏、链接与锚点、sitemap 与 robots

约定
verify-build.js 的路径清单不从路由表推导，验收方不信任被验对象。新增页面或旧地址时手动同步。
prerender.js 必须设置 NODE_ENV=production，否则开发期模板注释导致激活失配。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
