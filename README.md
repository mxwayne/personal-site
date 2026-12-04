# Wayne — Personal Site

Wayne 的轻量个人主页：介绍自己，展示项目与摄影作品，保存写作记录，并提供联系方式。

- 仓库：[mxwayne/personal-site](https://github.com/mxwayne/personal-site)
- 本地地址：开发服务 `http://127.0.0.1:8080`（`npm run dev`）；产物预览 `http://127.0.0.1:4173`（`npm run preview`）；Docker 预览 `http://127.0.0.1:8090`（`npm run docker:up`）。端口在 `vite.config.ts` 中固定，被占用时启动失败，不自动换端口。线上地址：https://personal-site.mengxw-edit.workers.dev（正式域名未定，页面为 noindex）。
- 技术栈：Vue 3、Vue Router、TypeScript 内容模型、Vite、CSS、Markdown。无需后端、数据库、账号或环境密钥。

## 运行与构建

Node 24（版本见 `.nvmrc`）。本地、CI 与 Docker 使用 Node 自带的 npm 11；Cloudflare 构建镜像固定 npm 10.9.2，没有覆盖变量。两个版本按同一锁文件安装出相同依赖，`engines` 同时允许两者。

```sh
nvm use
npm ci
npm run dev
npm run check-all  # lint、格式检查、类型检查、测试、生产构建及产物验收
npm run preview   # 预览 dist
```

构建命令为 `npm run build`，产物为 `dist/`。Vite 先构建浏览器资源，再复用 Vue 页面生成静态 HTML，当前包含六个主页面与六篇公开文章。页面标题、摘要和正文直接包含在 HTML 中，加载后由 Vue 接管搜索、筛选和作品查看。无需线上服务端进程或新依赖。

## 部署（Cloudflare Workers）

站点以 Workers 静态资源发布在 `https://personal-site.mengxw-edit.workers.dev`，没有 Worker 脚本。Cloudflare 连接本仓库的 `main` 分支，每次推送后自动执行：

- 构建命令：`npm run build && npm run verify:build`。验收失败时不发布。
- 部署命令：`npx wrangler deploy`，使用 `package.json` 中固定的 wrangler 版本。
- Node 版本：读取 `.nvmrc`。

托管规则分三个文件：

- `wrangler.jsonc`：上传 `dist/`；地址去掉 `.html` 与末尾斜杠；未命中的地址返回 `404.html` 与 HTTP 404。
- `public/_redirects`：`/articles/:slug` 301 到 `/writing/:slug`。`/works?type=models` 依赖查询参数，`_redirects` 不支持，由预渲染的 `works.html` 在浏览器端跳转。
- `public/_headers`：`/assets/*` 永久缓存；全站 `nosniff` 与 `X-Frame-Options: DENY`。

`docker/nginx.conf` 在本地复刻同样的规则。修改任一方时同步另一方。本地按 Cloudflare 规则预览：`npm run build && npx wrangler dev`。

## 正式域名与分享

正式域名尚未确定，当前不设置 `VITE_SITE_URL`。默认构建会写入 `noindex,follow`，不生成 canonical、绝对分享图片地址或 sitemap，避免把临时地址作为正式站点。

域名确定后，在构建环境设置公开配置 `VITE_SITE_URL` 为确认的 HTTPS 根网址并重新构建；不得包含路径、查询参数或片段。这不是密钥。配置后生成各页面的 canonical、Open Graph / Twitter 分享图片、`sitemap.xml` 和对应 `robots.txt`。文章使用其封面，其他页面使用现有摄影图。404 仍保持 noindex。设置此变量和本地构建不会发布网站。

## 自动检查

`npm run verify:build` 检查已有 `dist/`：所有公开页面、历史入口、文章正文、元信息、站内地址、资源、目录锚点和 sitemap。还会在临时副本中模拟缺页、正文丢失、错误链接与草稿误输出，确认检查能发现问题。它不会修改预览产物。

`.github/workflows/check.yml` 在后续推送、PR 或手动触发时使用 `.nvmrc` 的 Node 版本，运行干净安装和 `check-all`，分别验证域名留空与测试域名；不包含部署步骤。本地配置完成不代表远端任务已执行。

本轮开发目标与最终验收范围见 [开发目标](docs/DEVELOPMENT.md)。

## 更新内容

- 个人简介、技能和联系方式：`src/content/site.ts`
- 项目：`src/content/projects.ts`；每项指定 `group`（`products` 产品与工具、`explorations` 早期探索、`creative` 创作记录），`featured` 控制首页精选，截图和网站链接可选；添加封面时填写实际的 `coverWidth` / `coverHeight`，检查会核对尺寸。
- 摄影：`src/content/photography.json`；添加唯一 ID、标题、分类和图片路径，分类自动生成。
- Blender 作品图片与视频：`src/content/visual-studies.json`；保留课程练习/独立创作的区分。
- 文章：在 `src/content/writing/` 新增 Markdown，填写以下元数据后写正文。

```yaml
---
title: '文章标题'
slug: 'my-first-post'
date: '2026-09-18'
summary: '一句话摘要'
category: '创作记录'
tags: ['设计']
draft: true
---
```

准备公开时设为 `draft: false`。日期必须加引号；重复 slug、无效日期和缺失字段会阻止构建。文章使用 `/writing/:slug`，历史文章地址保留跳转。Markdown 不接受原始 HTML。正文中 `/images/` 下的本地图片会在构建时自动读取宽高，预留加载空间；图片丢失、无法读取尺寸或路径越界会指出文章文件并阻止构建。尺寸读取只在构建时运行，不增加浏览器依赖。二级标题自动生成文章目录，所有标题生成唯一锚点；修改标题会改变对应锚点。文章归档按年份自动分组，搜索与分类保存在地址参数 `q` / `category` 中；刷新或浏览器返回可恢复。文章末尾按归档顺序提供相邻文章入口，无需手动维护。

网页图片放在 `public/images/portfolio/`，优先 WebP；视频放在 `public/media/`，按需播放。不要把原始大图、重复视频和构建产物提交进仓库。保留原片应使用独立的素材归档。

六个页面为 `/`、`/about`、`/projects`、`/photography`、`/writing`、`/contact`。结构与本轮验收证据见 [精简记录](docs/SIMPLIFICATION.md)。
