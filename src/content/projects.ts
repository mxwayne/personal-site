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
