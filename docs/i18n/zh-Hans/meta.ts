import { SIZE, kb } from '../../sizes.ts'

/**
 * 搜索结果与链接预览所显示的内容：每个路由的标题和描述、面包屑名称，
 * 以及首页仅供爬虫读取的摘要。
 */
export default {
  home: {
    title: 'rei-kit：AI 友好的 Vue 3 组件库，适配 Tailwind CSS 4',
    description: `AI 友好的现代 Vue 3 组件库：123 个无障碍组件，适配 Tailwind CSS 4。每个属性都有 JSDoc，提供 llms.txt，TypeScript 优先，按钮仅 ${kb(SIZE.button)}。玻璃、粗野、柔和、静谧四种材质，十套 WCAG 调色板，支持深色模式。`,
  },
  components: {
    title: '全部 123 个 Vue 3 组件 — rei-kit，AI 友好的 Vue 组件库',
    description:
      '按类别浏览 rei-kit 的全部组件：表单、浮层、导航、数据表格与图表、动效和应用外壳。每个组件都具备无障碍支持、完整类型，并按角色适配 Tailwind CSS 4 主题。',
    crumb: '组件',
  },
  themes: {
    title: '主题：材质与调色板 — rei-kit',
    description:
      '四种材质（quiet、glass、brutal、soft）和十套通过 WCAG AA 的调色板，均含浅色与深色。在线预览，只需一个属性即可切换整个 Vue 组件库的外观。',
    crumb: '主题',
  },
  docs: {
    crumb: '文档',
    title: (page: string) => `${page} — rei-kit 文档`,
    description: (summary: string) =>
      `${summary} rei-kit 文档：无障碍的 Vue 3 与 Tailwind CSS 4 组件库。`,
  },
  notFound: {
    title: '页面未找到 — rei-kit',
    description: '此页面不存在。不妨去浏览 rei-kit 的 Vue 3 组件。',
  },
  /** 首页的静态摘要，供不运行 JavaScript 的爬虫读取。纯文本，链接由外层添加。 */
  crawl: {
    whyTitle: '为什么选择 rei-kit',
    why: (count: number) =>
      `适用于 Tailwind CSS 4 的 Vue 3 组件库，按角色而非颜色设计主题：一套 ${count} 个带类型的组件，三条相互独立的轴。它是可以随时升级的 npm 包，没有运行时依赖，在 Nuxt 和 Vite 中均可安全使用 SSR。`,
    materialsTitle: '四种材质：quiet、玻璃拟态、新粗野主义与柔和',
    materials:
      '在根元素上设置 data-material，所有表面一起变化：扁平的 quiet 卡片、磨砂的玻璃拟态、硬边的新粗野主义，或柔和的阴影。组件属性无需任何改动。',
    materialsLink: '预览材质',
    palettesTitle: '十套经 WCAG 检测的调色板，含浅色与深色',
    palettes:
      '设置 data-palette 即可从十套调色板中任选一套；每套都在浅色和深色模式下检测过 WCAG AA 对比度。',
    palettesLink: '主题文档',
    a11yTitle: '默认无障碍的 Vue 组件',
    a11y: '键盘支持、焦点管理和 ARIA 标注遵循 WAI-ARIA 模式；动效会遵从 prefers-reduced-motion。',
    a11yLink: '无障碍文档',
    installTitle: '三步安装 rei-kit',
    install:
      'pnpm add rei-kit，然后引入 tailwindcss 以及本套件的 tokens.css、materials.css 和 palettes.css，即可使用组件。',
  },
}
