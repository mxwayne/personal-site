/**
 * [INPUT]: 无依赖
 * [OUTPUT]: 导出 Project、Tone、ProjectStage 类型；导出 projects、projectGroups；导出 stackTone、stageTone、projectInitial、projectStage
 * [POS]: content 中的项目清单与分组。status 是给读者看的自由文本；projectStage 用正则从 status 推断阶段，阶段只决定标签颜色。生成封面的颜色取 stack 中第一个已知技术。私有仓库不填 github。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

export interface Project {
  id: string
  name: string
  description: string
  stack: string[]
  status: string
  featured: boolean
  group: 'products' | 'explorations' | 'creative'
  cover?: string
  coverWidth?: number
  coverHeight?: number
  coverAlt?: string
  coverCaption?: string
  github?: string
  website?: string
  writing?: string
}

// Local READMEs, source trees and public repository URLs checked on 2026-09-19.
// Keep private repositories unlinked and distinguish prototypes from releases.
export const projects: Project[] = [
  {
    id: 'openflow',
    group: 'products',
    name: 'OpenFlow',
    description:
      '把工单要求接到本地素材整理流程。配套浏览器扩展提取尺寸与数量，桌面端据此创建目录、校验素材并统一命名，减少重复操作。',
    stack: ['Electron', 'React', 'TypeScript', 'Chrome Extension'],
    status: '持续开发',
    featured: true,
    github: 'https://github.com/mxwayne/OpenFlow',
    writing: '/writing/openflow',
    cover: '/images/projects/openflow.webp',
    coverWidth: 1500,
    coverHeight: 940,
    coverAlt: 'OpenFlow 需求校验与命名工作流的演示界面',
    coverCaption: 'Design 界面 · 演示数据',
  },
  {
    id: 'agent-pulse',
    group: 'products',
    name: 'Agent Pulse',
    description:
      '让 AI 的工作状态走出聊天窗口。用 macOS 菜单栏、屏幕上的状态展示和一盏蓝牙实体灯，感知 Codex 任务的进展与验收结果。',
    stack: ['SwiftUI', 'ESP32-C3', 'Bluetooth LE'],
    status: '个人试用',
    featured: true,
    writing: '/writing/agent-pulse',
    cover: '/images/projects/agent-pulse.webp',
    coverWidth: 982,
    coverHeight: 722,
    coverAlt: 'Agent Pulse 任务状态与灯效的独立演示界面',
    coverCaption: 'Design 界面 · 演示数据',
  },
  {
    id: 'tango',
    group: 'products',
    name: 'Tango',
    description:
      '围绕日常场景学习日语的 iOS 应用。将话题词汇、翻卡复习、拍照识词和错词练习放在一起，让学习从身边的事物开始。',
    stack: ['SwiftUI', 'SwiftData', 'iOS'],
    status: '开发中 · 尚未上架',
    featured: true,
  },
  {
    id: 'popo-downloader',
    group: 'products',
    name: 'POPO 稳定下载助手',
    description:
      '为 POPO 文件夹下载补上队列、暂停和重试。浏览器扩展整理所选目录中的文件，交给 Gopeed 传输，并保留原来的目录结构。',
    stack: ['React', 'TypeScript', 'Chrome Extension', 'Gopeed'],
    status: '持续维护',
    featured: true,
    github: 'https://github.com/mxwayne/popo-downloader',
  },
  {
    id: 'mplus-console',
    group: 'products',
    name: 'M+控制台',
    description:
      '连接业务页面与飞书的桌面工具。通过浏览器扩展只读采集数据，在本地去重、汇总，再同步到飞书多维表格，方便查看与跟踪。',
    stack: ['Electron', 'React', 'Chrome Extension', '飞书开放平台'],
    status: '内部工具',
    featured: false,
  },
  {
    id: 'mplus-reminder',
    group: 'products',
    name: 'M+提醒',
    description:
      '盯住素材审核里的“不通过”。在 Windows 桌面只读监测广告平台的人工审核节点，按组和游戏筛选范围，用悬浮窗、声音和系统通知第一时间提醒。',
    stack: ['Electron', 'React', 'Windows'],
    status: '内部工具',
    featured: false,
  },
  {
    id: 'gamebrainos',
    group: 'products',
    name: 'GameBrainOS',
    description:
      '为游戏买量团队做的创意生产系统。把周计划、任务看板、脚本与图片生成、审核反馈和游戏知识库串成一条流程，让每批素材的过审经验沉淀下来。',
    stack: ['React', 'Python', 'SQLite', 'ChromaDB', 'AI 生成'],
    status: '团队内网使用',
    featured: false,
  },
  {
    id: 'datum',
    group: 'explorations',
    name: 'Datum',
    description:
      '本地优先的个人数据底座。每条事实都有版本、当前状态和可审计的历史，修改只由本人确认，为之后受控地开放给 AI 使用打基础。',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'MCP'],
    status: '早期开发 · V0.2',
    featured: false,
  },
  {
    id: 'personal-workbench',
    group: 'explorations',
    name: '个人工作台',
    description:
      '建立在 Datum 之上的日常入口。网页端管理项目、灵感与提醒；Hermes 插件记录饮食、健身与记账，支持微信截图本地识别后由本人确认入账。',
    stack: ['React', 'Python', 'Swift OCR', 'Hermes 插件'],
    status: '个人试用',
    featured: false,
  },
  {
    id: 'design-system',
    group: 'explorations',
    name: 'DesignSystem',
    description:
      '从 SwiftUI 开始整理自己的设计语言。把颜色、排版、间距与动效转成可复用的规则和 Tokens，在 macOS 预览工具中检验。',
    stack: ['SwiftUI', 'Swift Package', 'Design Tokens'],
    status: '早期开发',
    featured: false,
    github: 'https://github.com/mxwayne/design-system',
  },
  {
    id: 'personal-site',
    group: 'products',
    name: 'Personal Site',
    description: '我的个人主页。整理项目、摄影与写作，用一个轻量的网站持续记录自己的创作。',
    stack: ['Vue', 'TypeScript', 'Vite', 'Markdown'],
    status: '持续维护',
    featured: false,
    github: 'https://github.com/mxwayne/personal-site',
    writing: '/writing/personal-site',
  },
  {
    id: 'trails',
    group: 'explorations',
    name: 'Trails / Trail Log',
    description:
      '围绕旅行轨迹与徒步记录展开的个人 App 实践。从 Web 原型转向 SwiftUI，记录对地图、路线与户外体验的探索。',
    stack: ['Swift', 'SwiftUI', 'Xcode'],
    status: '开发记录 · 2024–2025',
    featured: false,
    writing: '/writing/trail-log',
  },
  {
    id: 'blender-studies',
    group: 'creative',
    name: 'Blender 创作与练习',
    description:
      '从材质与光照练习，到角色和海岛场景的独立创作。保留学习过程，并明确区分课程案例与个人作品。',
    stack: ['Blender', '建模', '材质', '渲染'],
    status: '作品集',
    featured: false,
    cover: '/images/portfolio/original-2.webp',
    coverWidth: 1600,
    coverHeight: 1200,
    coverAlt: '独立创作的梦幻海岛场景渲染',
    writing: '/writing/3d-modeling-journey',
  },
]

export const projectGroups = [
  { id: 'products', title: '产品与工具', description: '从实际需求出发，持续构建与维护。' },
  { id: 'explorations', title: '早期探索', description: '还在成形的想法，以及早期的开发记录。' },
  { id: 'creative', title: '创作记录', description: '设计、建模与视觉表达的练习。' },
] as const

export type Tone = 'blue' | 'teal' | 'green' | 'amber' | 'orange' | 'violet' | 'slate'
export type ProjectStage = 'active' | 'in-use' | 'building' | 'archived'

// Generated covers take their color from the first stack entry with a known family.
const stackTones: Record<string, Tone> = {
  Electron: 'teal',
  React: 'blue',
  SwiftUI: 'orange',
  Swift: 'orange',
  'Next.js': 'violet',
  Vue: 'green',
  Blender: 'amber',
}

const stageTones: Record<ProjectStage, Tone> = {
  active: 'green',
  'in-use': 'blue',
  building: 'amber',
  archived: 'slate',
}

export const stackTone = (project: Project): Tone =>
  project.stack.map(item => stackTones[item]).find(Boolean) ?? 'slate'

export const projectInitial = (project: Project) => Array.from(project.name)[0].toUpperCase()

// Status stays free text for readers; the stage only drives the tag color.
export function projectStage(project: Project): ProjectStage {
  const { status } = project
  if (/持续/.test(status)) return 'active'
  if (/试用|内网|内部/.test(status)) return 'in-use'
  if (/开发中|早期/.test(status)) return 'building'
  return 'archived'
}

export const stageTone = (project: Project): Tone => stageTones[projectStage(project)]
