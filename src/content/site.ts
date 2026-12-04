/**
 * [INPUT]: 无依赖
 * [OUTPUT]: 导出 site 对象
 * [POS]: content 中的个人信息唯一来源：名称、简介、联系方式、技能、社交链接、"最近在做"。now.project 必须等于 projects.ts 中某个项目 id，site-content 测试强制此约束。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

export const site = {
  name: 'Wayne',
  description:
    'Wayne，全职 Vibe Builder。用 AI、设计与代码构建实用工具，分享项目、摄影与开发记录。',
  introduction: ['把想法做成', '用得上的工具。'],
  direction: '全职 Vibe Builder，以设计为起点，与 AI 一起构建产品。',
  location: '四川，成都',
  // Shown under the home intro. `project` must match an id in projects.ts.
  now: {
    project: 'datum',
    text: '本地优先的个人数据底座，正在做 V0.2；个人工作台也在它之上试用中。',
  },
  portrait: '/images/portfolio/portrait.webp',
  email: 'mengxw.edit@gmail.com',
  github: 'https://github.com/mxwayne',
  bio: [
    '我是一名全职 Vibe Builder，有视觉传达设计背景。我从实际遇到的问题出发，借助 AI 编写代码，把想法逐步做成可以使用的产品。',
    '最近的项目涵盖素材整理、批量下载、日语学习，以及显示 AI 任务状态的桌面灯。我关心一个工具怎样融入日常，也在实现、测试和反复使用中继续学习。',
    '设计和摄影依然是我的一部分。工作之外，我用镜头记录自然光、山川湖海，以及城市里容易被忽略的细节，也在这里留下作品与开发过程。',
  ],
  focus: [
    'AI 辅助的产品构建与迭代',
    '桌面工具、浏览器扩展与工作流自动化',
    '原生应用、软硬件联动与清晰的交互',
  ],
  skills: [
    { label: '设计', tools: ['Photoshop', 'Illustrator', '视觉传达', '平面设计'] },
    { label: '影像', tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sony A7R II'] },
    {
      label: '产品构建',
      tools: ['Codex', 'TypeScript', 'React', 'Vue', 'Electron', 'SwiftUI', 'Git'],
    },
    { label: '三维创作', tools: ['Blender'] },
  ],
  interests: ['摄影', '阅读', '旅行', '咖啡', '健身'],
  social: [
    { name: 'GitHub', url: 'https://github.com/mxwayne' },
    { name: 'Bilibili', url: 'https://space.bilibili.com/2092589163' },
    { name: '小红书', url: 'https://www.xiaohongshu.com/user/profile/5b876e3bc9af0700010109aa' },
    { name: 'YouTube', url: 'https://www.youtube.com/channel/UCWsm3OC_I_S572PVoz85CBg' },
    { name: 'Kavyar', url: 'https://kavyar.com/zvgw9svqijj3' },
  ],
}
