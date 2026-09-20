# Personal Site Simplification — 执行记录

目标：Wayne 的个人主页，以 Home、About、Projects、Photography、Writing、Contact 六个区域呈现真实内容。沿用 Vue / Vite 和现有视觉，不引入后台或新应用功能。

## Phase 1 — Audit

| 分类 | 当前证据 | 处理 |
| --- | --- | --- |
| KEEP | Vue、Router、Vite；共享页头/页脚；轻量 CSS；Markdown 构建解析 | 复用展示基础与文章安全校验 |
| REMOVE | `src/ai`、简历/OCR/Avatar 组件、services、stores、composables、Express `server`、相关脚本/配置/测试/文档 | 完整退出代码、依赖及命令 |
| MIGRATE | 3 篇文章、40 张照片、12 件 Blender 练习/创作、2 段本地创作视频、个人简介和已有项目资料 | Markdown 写作、摄影数据、项目数据及个人信息；Blender 只保留作品图片/视频和文字 |
| MIGRATE | 旧图片双份储存，工作树中的原图和大视频 | 校验仓库外备份，再保留优化后的网页资源；不改 Git 历史 |
| UNKNOWN → REMOVE | FlatVisual / 3DModelling 的 picsum 示例；视频页明确标记“示例视频数据”，含无效 ID | 不当作本人真实作品发布，源码在备份/Git 中可恢复 |
| UNKNOWN → MIGRATE | `userProfile.js` 包含 2025 年教育和实习资料、Trails App 自学记录 | 迁移静态个人资料；不把“应届/刚完成/开发中”等旧时态冒充当前状态 |
| UNKNOWN → CHECK | 无 `.vercel/project.json`、无 GitHub Actions；`vercel.json` 为 Vite 静态 SPA | Phase 7 查托管关联，只读核对；不发布 |

删除前的保护措施：完整工作树（不含依赖、构建和 Git 对象）备份到 `/Users/neo/Documents/Personal Site Archive/2026-09-18-before-simplification/worktree.tar.gz`，逐文件 SHA-256 比对通过后才删除。原始照片、视频、旧个人资料均可恢复。网页展示使用已有 WebP，内容迁移须通过图片/文章/作品完整性检查。

参考 [mldangelo/personal-site](https://github.com/mldangelo/personal-site) 的个人展示定位与内容分离方式；不复制实现、视觉和框架。

## Phase 2–5 — 实施结果

- 应用功能完整删除：AI/岗位匹配、OCR、简历编辑/PDF/云同步、Avatar/3D 运行时、登录注册、存储管理、订阅和 Express。相关 services/stores/composables/scripts/tests/env 配置及旧模块文档同步删除。
- 最终页面：Home、About、Projects、Photography、Writing、Contact，另有文章详情和必要的 404。旧文章、作品和摄影链接跳转到新位置；旧订阅入口只指向联系页，没有订阅功能。
- 3 篇文章迁移到 `src/content/writing/`；40 张照片进入 `photography.json`；12 件创作进入 `visual-studies.json`。作品标题、描述、类别和图片已与备份逐项核对；52 张作品图片字节一致。两段视频保留完整时长 3.125 秒 / 10 秒，转为 720p H.264 yuv420p、按需播放。
- `site.ts` 集中维护个人介绍、方向、技能与联系入口；`projects.ts` 集中维护 3 个真实项目。Trails 标注 2024–2025 开发记录，不虚构当前发布状态；原始教育/实习资料在备份中完整保留，页面使用无过时时态的概述。
- 全部有效品牌名称为 Wayne / mxwayne / personal-site。源码、配置、文档和产物的旧品牌扫描为 0；Git 历史和远端尚未更新的托管记录不属于当前源码。
- README 缩减为介绍、实际技术栈、运行/构建和内容维护。Tailwind 在当前页面无实际用途，随旧样式和插件删除；保留现有 CSS，未迁移框架。

## Phase 6 — 验证

| 检查 | 实际结果 |
| --- | --- |
| `npm install --no-audit --no-fund` | PASS |
| `npm ci --no-audit --no-fund` | PASS，锁文件可重复安装 |
| `npm run lint` | PASS，0 errors / 0 warnings |
| `npm run type-check` | PASS，含未使用局部变量/参数检查 |
| `npm test` | PASS，6 项；覆盖 Markdown 安全、元数据、草稿和重复 URL、内容/媒体保全、全部内容内链和资源引用 |
| `npm run build` | PASS，47 个构建模块 |
| `git diff --check` | PASS |
| 机械 UI 检查 | 无检测项；同时做真实浏览器检查 |
| 桌面页面 | 六个核心页面标题、导航和内容正常，无已加载图片损坏 |
| 手机页面 | 六页在 375px 无横向溢出；320px 首页导航和标题可读 |
| 摄影 | 全部 40 件；自然分类 10 件；图片放大；Esc 关闭后焦点返回触发按钮 |
| 项目作品 | 全部 12 件；课程 9 / 独立创作 3；两段视频在浏览器 readyState=4 且播放到完整时长，无解码错误 |
| 写作 | 搜索无结果→清除筛选→恢复 3 篇；旧 `/blog/6`、`/blog/7` 跳转正确 |
| 旧功能 | login/signup/ai/storage/avatar-test 均显示 404；不存在旧模块源码或禁止的依赖包 |
| 浏览器错误日志 | 0 条 error |

`Article.vue` 仅渲染仓库 Markdown 的构建结果，原始 HTML 禁用、危险链接有测试；该处有带原因的单点 v-html lint 注释。安装仍提示旧 ESLint 工具链弃用信息，不影响本轮检查；本轮没有扩展为全栈版本升级。

## Phase 7 — Repository / Deployment

- 当前和目标仓库均为 `mxwayne/personal-site`。
- `origin = git@github.com:mxwayne/personal-site.git`；SSH `git ls-remote` 成功，默认分支 main。
- GitHub Actions 查询为 0 个 workflow；仓库内也没有旧 workflow/badge。
- `vercel.json` 使用 `npm ci`、`npm run build`、`dist` 和 SPA rewrite，无 API/function/backend 配置。当前运行无需环境密钥，也没有本地 `.env` 或 `.vercel/project.json`。
- Vercel 只读查询：现有项目 ID `prj_Z8Ww9kZLA2LyidsWzqK4Xl12VePc` 的 Git link 仍显示旧用户名和旧仓库名称。后续上线前需要重新关联到新仓库；本轮没有变更远端设置、DNS 或权限。
- 本轮未 commit、push 或 deploy；没有已验收的新版生产网址。SPA 的未知路径显示 404 内容，HTTP 状态仍取决于托管回退配置。

## Phase 8 — Repository Size Audit

以下为逻辑字节大小，MB = 1,000,000 bytes。工作树口径不包含 `.git`、`node_modules`、`dist`，仓库外备份也不计入。

| 项目 | 精简前 | 精简后 |
| --- | ---: | ---: |
| 工作树 | 287.57 MB | 4.29 MB |
| public 网页资源 | 95.38 MB | 4.06 MB |
| dist 构建产物 | 95.53 MB | 4.22 MB |
| node_modules | 450.46 MB | 110.54 MB |
| 直接运行依赖 | 28 | 2 |
| 开发依赖 | 17 | 12 |
| lockfile 包记录 | 694 | 242 |

当前所有 JS 分块合计 146.3 kB（各块 gzip 合计 60.4 kB），路由按需加载。此前博客基础已移除了主包中的旧工具，故本轮主要收益在依赖、媒体、部署体积和源代码维护范围；不声称此次所有 JS 分块比此前基础版更小。

当前主要目录：

| 目录 | 大小 |
| --- | ---: |
| `public` | 4.065 MB |
| `src` | 0.077 MB |
| `docs` | 0.009 MB |
| `scripts` | 0.004 MB |
| `tests` | 0.006 MB |
| `.git` | 389.723 MB |

当前最大的文件：

| 文件 | 大小 |
| --- | ---: |
| `public/images/portfolio/photo-21.webp` | 325.6 kB |
| `public/images/portfolio/photo-18.webp` | 293.4 kB |
| `public/images/portfolio/photo-20.webp` | 222.4 kB |
| `public/media/island-study.mp4` | 177.4 kB |
| `public/images/portfolio/photo-19.webp` | 153.0 kB |

历史最大的 Git blob（`git rev-list --objects --all` / `git cat-file --batch-check`）：

| 历史路径 | 原始 blob 大小 |
| --- | ---: |
| `public/images/3D/几何物体.png` | 30.77 MB |
| `src/assets/images/photos/photowork/Coffee2.jpeg` | 30.49 MB |
| `src/assets/images/photos/photowork/lotus leaf.jpeg` | 26.22 MB |
| `src/assets/images/photos/photowork/Coffee.jpeg` | 25.13 MB |
| `src/assets/images/photos/photowork/boat3.jpeg` | 24.40 MB |
| `src/assets/images/photos/photowork/limb.jpeg` | 21.58 MB |
| `src/assets/images/photos/photowork/observation wheel.jpeg` | 20.59 MB |
| `src/assets/images/photos/photowork/swan.jpeg` | 20.09 MB |

`.git` 仍约 389.7 MB；pack 为 367.44 MiB，另有 4.71 MiB loose objects。删除当前文件不会缩小旧 Git 历史。这些大原图和旧重复资源是后续历史清理的主要对象。建议先保管原始素材备份，再单独决定是否重写历史；本轮未执行 filter-repo、BFG、force push、gc 或其他历史清理。

## 完成审计

文档 1–4：定位收敛、保留 Vue/Vite，无新框架或后端；5：六页及内容要素已实测；6–8：旧功能/依赖/目录完整退出；9–11：命名、GitHub/SSH remote、README 完成；12–13：体积审计和个人内容保护有备份与迁移比对证据；14–15：现有视觉延续、响应式和按需资源验收；16：没有新增禁止功能；17：按阶段记录实施；18：产品、构建、命名、维护方式符合目标；19：无额外审批阻塞，未越过线上发布和历史操作边界；20：交付报告区分本地 PASS 与外部待办。

仅剩独立外部事项：Vercel 重新关联与新版发布；如需缩小 clone 体积，另行决定 Git 历史清理。本轮本地精简范围完成。

## 内容更新 · 2026-09-19

用户确认当前职业为「全职 Vibe Builder」。首页、关于页与默认页面描述已同步，视觉设计和摄影保留为个人背景与兴趣。

项目依据本地 README、源码入口和包配置整理；目录存在不等于原创项目或已发布产品。首页精选 OpenFlow、Agent Pulse、Tango、POPO 稳定下载助手，项目页补充 M+控制台、DesignSystem、Personal Site，并保留 Trails 和 Blender 的历史记录。

| 项目 | 核对的本地资料 | 展示边界 |
| --- | --- | --- |
| OpenFlow | `../openflow/README.md`、`package.json`、`src/`、`extensions/chrome/` | 桌面素材工作流与配套扩展；持续开发 |
| Agent Pulse | `~/Developer/agent-pulse/README.md`、`agent-pulse/`、`Firmware/` | 个人试用；不宣称所有桌面自动跟随能力已完成 |
| Tango | `~/Documents/Xcode/tango/README.md`、`tango/` | 开发中，尚未上架；私有源码不加链接 |
| POPO 稳定下载助手 | `../popo-downloader/README.md`、`package.json`、`src/` | 浏览器扩展与 Gopeed 协作；持续维护 |
| M+控制台 | `~/Developer/mplus_feishu/README.md`、`package.json` | 内部工具，只写通用用途；私有源码不加链接 |
| DesignSystem | `~/Developer/design-system/README.md`、`Sources/DesignSystem/Documentation.docc/Roadmap.md` | 早期开发；基础规则和 Tokens，不写成完整组件库 |

GitHub API 已确认 OpenFlow、popo-downloader、design-system、personal-site 为 `mxwayne` 下的公开仓库，使用返回的规范 URL。Tango、mplus_feishu 为私有仓库；Agent Pulse 未配置 origin。

未纳入本轮展示：Open Lovable、Hermes、IP as Logo 等第三方项目；重复工作副本与发布仓库；Datum 等工程骨架。GameBrainOS 属于团队内网项目，本轮不补写个人贡献或引用内部业务资料。Onward 暂不补入，避免在未核对功能进度的情况下扩充列表。

本轮首次验证出现 ESLint 模块加载失败与 Git HEAD 读取失败；相关依赖和 Git pack 带有 macOS `dataless` 文件标记。依赖按现有锁文件重新安装；未删除、重写或修复 Git 数据，不据此判断历史已损坏。

更新后验证：`npm run check-all` 通过（lint、类型检查、6 项测试、生产构建）；Impeccable 检测无发现。浏览器确认首页 4 项精选、项目页 9 项、关于页职业文案和公开仓库链接；375px 关于/项目页与 320px 首页无横向溢出，浏览器错误日志为空。本地预览为 `http://127.0.0.1:5188/`。Git HEAD 读取异常仍未解决，本轮没有提交、推送或部署。

## Git 恢复与项目案例 · 2026-09-19

### Git 恢复

旧 Git pack 的文件元数据显示 385,264,437 字节，但逐字节读取返回 0 字节；它仍带有 `dataless` 标记。工作区的 99 个文件先备份并逐一校验 SHA-256，Git 元数据也已归档。回滚材料位于仓库外的 `~/Documents/Personal Site Archive/2026-09-19-125011-before-project-cases/`。

从现有 SSH origin 创建独立 bare 副本，其 `git fsck --full` 通过，远端 HEAD 与原本地 HEAD 均为 `67383e400d8d04538a32c1179558c898d7260823`。随后把旧 pack/idx/rev 移到回滚目录，复制已验证的远端 pack；本地 269 个散装对象已按解压内容与对象 ID 校验，全部有效并保留。工作区、分支引用、索引、reflog 和 remote 未因恢复而重置。本地 `git fsck --full --no-dangling` 与 `git diff --check` 通过。

### 案例与素材来源

- 新增 `/writing/openflow` 与 `/writing/agent-pulse` 两篇 Markdown 项目记录，涵盖问题、流程、实现取舍、现有范围与当前进度。项目标题和阅读入口链接到对应文章。
- 首页顺序为介绍、精选项目、最近写下的、光影片刻。文章总数由 3 篇增至 5 篇，历史文章日期不变。
- OpenFlow 图片来自原项目源码的独立 Design 界面。由于原目录依赖的占位文件读取异常，在仓库外复制渲染器与共享源码、安装临时依赖运行隔离预览，未修改原项目。截取“需求校验与批量命名”的模拟结果；裁去右侧与页面无关的浏览器扩展悬浮按钮。
- Agent Pulse 图片来自已安装的独立 Agent Pulse Design 应用“业务组合”场景。未连接、配置或操作实体灯与真实任务。
- 两图均保留真实界面内容，只转换为 WebP；列表和正文明确标注 Design / 演示数据。原图链接可打开完整图片。临时预览与截图中间文件在完成后清理。
- 网站沿用 Vue/Vite 与既有 Markdown 渲染，没有新增依赖、后端或单独的案例内容系统。

### 验证与基线

lint、类型检查、6 项现有测试、生产构建与 Impeccable 检测通过。浏览器核对桌面案例、原图链接、文章入口、375px 阅读与项目布局、320px 首页顺序及无横向溢出。旧预览标签页记录过构建更替后的过期资源请求；重新加载并使用新标签页走通首页 → OpenFlow → 文章列表 → Agent Pulse 后，错误日志为空。

本轮把此前未提交的个人站精简成果与这次案例整理保存为本地 Git 基线；未推送、部署或重写历史。后续再推进项目分组、更多案例、分享元信息与正式发布准备。

## 项目分组、阅读导航与静态页面 · 2026-09-20

- 项目页按产品与工具、早期探索、创作记录分组，保留首页四项精选与既有九个项目；组内标题调整为三级标题。
- Markdown 二级标题自动生成文章目录，标题锚点支持中文、行内格式与重复标题。联系文案同步产品构建与 AI 工具交流的定位。
- 构建阶段复用 Vue 组件生成六个主页面和五篇文章的完整 HTML，以及历史入口和 404 页面；浏览器继续负责搜索、筛选与作品弹窗。无新增依赖或线上服务。
- 用户明确正式域名尚未确定，先完成本地准备。未配置 `VITE_SITE_URL` 时输出 noindex，不生成 canonical、绝对分享图片地址或 sitemap。配置确认的 HTTPS 根网址后，构建生成页面分享元信息和 sitemap；404 始终 noindex。
- Vercel 改为静态 clean URLs，取消全站 SPA 回退。托管环境中的 HTTP 404、永久重定向及实际分享抓取尚未验收；本地 Vite preview 不能替代这项发布验收。

验收发现并修复两处问题：预渲染必须使用生产模式，否则开发注释导致 Vue hydration 结构不一致；首次直接打开带锚点的历史地址必须等待页面挂载，再定位目标。正文 HTML 插入模板使用替换函数，避免正文中的美元符号被当成替换语法。

验证结果：`npm run check-all` 通过（lint、类型检查、10 项测试、生产构建）。域名留空和使用示例域名的两种构建分别检查静态正文、分享图片地址、canonical、sitemap 及 404；测试后恢复无域名构建。浏览器确认直接打开项目与文章得到对应静态 HTML，目录跳转与返回、文章搜索、作品筛选、图片查看及 Escape 关闭正常；375px 长文目录与 320px 项目分组无横向溢出。修复后浏览器无 hydration 报错。旧 `/works?type=models` 定位到 Blender 作品区，缺失文章显示未找到并保持 noindex。

README 已补充内容维护、域名配置和静态托管说明。本轮保存本地提交，未推送或部署。

## 博客归档与连续阅读 · 2026-09-20

本轮继续围绕原始目标中的「内容优先、容易理解、长期更新」完善博客：

- 文章归档根据文章日期自动按年份分组；首页和年份分组下的文章标题使用三级标题，保留清晰的标题层级。
- 搜索词与分类保存在 URL 的 `q` / `category` 参数中。刷新与浏览器返回恢复筛选；输入使用 replace 更新地址，避免每个字符产生一条历史记录。仅修改查询参数时保留滚动位置。静态 HTML 仍输出完整归档，客户端接管后恢复筛选，避免 hydration 差异。
- 文章末尾根据现有排序提供较新、较早的相邻文章入口，首尾文章仅显示存在的一项，不需要手工维护。
- 根据用户最初精简目标、当前源码和已完成的迁移记录，新增「给个人网站做减法：回到内容本身」。明确本地迭代与正式发布的区别，没有虚构体验数据或上线结果。Personal Site 项目已关联此文。
- 搜索框输入字号为 16px；有结果时提供清除筛选，无结果时保留单一恢复按钮。没有新增依赖、后台或服务。

验证：`npm run check-all` 通过（lint、类型检查、10 项测试、生产构建）；生成六个主页面和六篇文章，共 12 个公开内容页面。Impeccable 检测无发现。浏览器验证按年归档、组合筛选、刷新恢复、阅读后返回、空结果清除、新文章目录及相邻文章跳转；375px 归档与 320px 新文章无横向溢出，错误日志为空。正式域名仍留空，静态 HTML 保持 noindex。未推送或部署。
