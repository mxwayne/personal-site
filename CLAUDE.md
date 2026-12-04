# personal-site - Wayne 的轻量静态个人主页
Vue 3.5.46 + Vue Router 4.5.1 + Vite 7.3.8 + TypeScript 5.8.3 + markdown-it 15.0.3 + Node 24.19.0 / npm 11（Cloudflare 构建为 npm 10.9.2）

本站是纯静态站：没有后端、数据库、账号和密钥。
`npm run build` 先执行 Vite 客户端构建，再由 `scripts/prerender.js` 生成每个公开页面的 HTML。
浏览器加载 HTML 后，Vue 接管交互（搜索、筛选、作品查看）。
`VITE_SITE_URL` 为空时，页面输出 `noindex`，且不生成 canonical 与 sitemap。正式域名未定，保持为空。

<directory>
src/ - 站点源码，客户端入口 `main.ts`，预渲染入口 `entry-static.js` (5子目录: views, components, content, router, assets)，见 src/CLAUDE.md
src/content/ - 唯一内容源：项目、站点信息、摄影、文章 Markdown；改内容只改这里，见 src/content/CLAUDE.md
scripts/ - 构建期脚本：Markdown 解析插件、静态预渲染、产物验收，见 scripts/CLAUDE.md
tests/ - Node 内置 test runner：unit/ 校验内容，build/ 对产物做故障注入，见 tests/CLAUDE.md
public/ - 原样拷贝的静态资源 (2子目录: images, media)；只允许 webp/mp4，每个文件都必须被内容引用；例外：favicon.svg、Cloudflare 的 _redirects 与 _headers
docs/ - 开发目标、验收记录与简化决策 (DEVELOPMENT.md, SIMPLIFICATION.md)
docker/ - nginx 配置，供本地 Docker 预览镜像使用
</directory>

<config>
vite.config.ts - 构建配置与端口唯一来源：dev 8080、preview 4173，均为 strictPort；define 注入 import.meta.env.BUILD_YEAR
.claude/launch.json - 编辑器启动项，只调用 npm scripts，不重复声明端口参数
wrangler.jsonc - Cloudflare Workers 静态资源部署：上传 dist，drop-trailing-slash，404-page；wrangler 4.171.0 固定在 devDependencies
public/_redirects / public/_headers - Cloudflare 跳转与响应头，构建时进入 dist；docker/nginx.conf 在本地复刻同样规则
Dockerfile / docker-compose.yml - 多阶段镜像：Node 构建并验收，nginx 提供服务，端口 8090
.github/workflows/check.yml - CI 在 VITE_SITE_URL 为空和有值两个分支上运行 check-all
.nvmrc - Node 版本锁定 24.19.0，CI 与 Docker 读取同一版本
eslint.config.js / .prettierrc / tsconfig.json - lint、格式与类型检查配置
</config>

<rules>
完整检查：`npm run check-all`，依次执行 lint、格式检查、类型检查、单元测试、构建和产物验收。
格式不通过时运行 `npm run format`。格式规则在 .prettierrc，检查范围是 src、scripts、tests 与根目录 js/ts。
本地地址：dev `127.0.0.1:8080`，preview `127.0.0.1:4173`，Docker `127.0.0.1:8090`。
端口被占用时启动失败。不要加命令行端口参数绕过 `vite.config.ts`。
部署：Cloudflare Workers Builds 监听 main，发布到 https://personal-site.mengxw-edit.workers.dev；非 main 分支生成预览地址；构建命令 `npm run build && npm run verify:build`，部署命令 `npx wrangler deploy`。
托管规则改动时，同步修改 public/_redirects、public/_headers 与 docker/nginx.conf。
npm 版本：Cloudflare 构建镜像固定 npm 10.9.2，无覆盖变量；其他环境用 npm 11。engines 允许两者。
升级依赖后，在临时目录运行 `npx -y npm@10.9.2 ci`，确认锁文件不被改写。
`/output` 是本地生成物目录（设计导出、生图结果），已忽略，不进入仓库。
`sites-personal/` 是独立 Git 仓库，由 `.git/info/exclude` 排除。本仓库的修改不同步到它。
</rules>

法则: 极简·稳定·导航·版本精确
