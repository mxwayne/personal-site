# src/
> L2 | 父级: /CLAUDE.md

站点源码。一套 Vue 组件有两个入口：浏览器入口与预渲染入口。
同一份路由表与元数据函数在两端运行，因此预渲染 HTML 与激活后的页面一致。

数据流：content/ → router/ 与 views/ → App.vue → main.ts（浏览器）或 entry-static.js（预渲染）。
依赖方向单向：views 依赖 components 与 content；content 不依赖任何组件。

子模块
assets/: 全站样式，四个 CSS 层，见 assets/CLAUDE.md
components/: 可复用组件，被 views 引用，见 components/CLAUDE.md
content/: 站点数据唯一来源，见 content/CLAUDE.md
views/: 路由页面，每个文件对应一条路由，见 views/CLAUDE.md

成员清单
main.ts: 浏览器入口，按 #app 的 data-page 选择 createSSRApp 激活或 createApp 新渲染，首屏分块失败时挂载重试界面
entry-static.js: 预渲染入口，只由 scripts/prerender.js 加载，导出 render(path)、publicPaths、legacyPaths
App.vue: 全站外壳，页头 + main + 页脚，捕获路由与组件错误，切页后把焦点移到 #main-content
router/index.js: 唯一路由表，meta 存页面标题与描述，重定向路由承接旧站地址，SSR 用内存 history
env.d.ts: virtual:blog-posts 的 Post 类型，镜像 scripts/blog-content.js 中 parseArticle 的返回值

约定
新增页面：在 router/index.js 加路由，在 views/ 加组件，再同步 scripts/verify-build.js 的路径清单。
新增旧地址重定向：只加在 router/index.js；prerender 自动生成兼容 HTML；verify-build.js 同步清单。
路径别名 @ 指向 src/。content/metadata.js 例外：它用相对路径导入，供 Node 测试直接加载。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
