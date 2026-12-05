import { SIZE, kb } from '../../sizes.ts'

/**
 * 首页中会出现两次的文字：一次在应用里，一次在爬虫于水合之前读取的
 * 静态 HTML 里（`scripts/prerender-docs.mjs`，它同时把常见问题转成
 * FAQPage JSON-LD）。每条说法都有 README、测试或 bench/results.json 作依据。
 */
export default {
  h1: '适用于 Tailwind CSS 4 的无障碍 Vue 3 组件库',
  faqTitle: '常见问题',
  faq: [
    {
      q: 'rei-kit 是什么？',
      a: 'rei-kit 是面向 Tailwind CSS 4 的开源 Vue 3 组件库和设计系统。每个组件都按角色而非颜色设计主题，因此四种材质（quiet、玻璃拟态、新粗野主义和柔和）、十套调色板以及浅色或深色模式，都能用同一份标记实现。',
    },
    {
      q: '支持 Tailwind CSS 4 吗？',
      a: '支持，而且只支持 Tailwind CSS 4。先引入 tailwindcss，再引入本套件的 tokens.css、materials.css 和 palettes.css；token 都是普通的 CSS 自定义属性，无需扩展 Tailwind 配置。不支持 Tailwind 3 和 Vue 2。',
    },
    {
      q: '能用于 Nuxt 和服务端渲染吗？',
      a: '可以。在 Nuxt 中它就是一个普通的 Vue 依赖，照常从 rei-kit 导入组件即可。每个组件都可安全用于 SSR，并有测试在服务端渲染每一个组件。没有 Nuxt 模块，也不需要。',
    },
    {
      q: '组件的无障碍程度如何？',
      a: '组件在键盘操作、焦点和标注方面遵循 WAI-ARIA 模式，每套调色板都在浅色和深色下检测过 WCAG AA 对比度。浮层会锁定并归还焦点，动效在 prefers-reduced-motion 下自动关闭。',
    },
    {
      q: '如何切换主题？',
      a: '在根元素上设置一个属性：data-material 选材质，data-palette 选调色板，dark 类选模式。无需改动任何组件，所有表面一起跟随变化。',
    },
    {
      q: '体积有多大，支持 tree-shaking 吗？',
      a: `每个组件都是独立的、可 tree-shaking 的模块，没有运行时依赖。在压缩并 gzip、不含 Vue 的情况下实测：一个按钮的 JavaScript 为 ${kb(SIZE.button)}，按钮、输入框和模态框合计 ${kb(SIZE.trio)}，全部组件为 ${kb(SIZE.all)}。共享的核心 CSS 为 ${kb(SIZE.css)}，无论导入多少都只付出一次。`,
    },
    {
      q: 'rei-kit 对 AI 友好吗？',
      a: '是的。每个组件页都有 AI 提示词标签页，提供可直接粘贴的提示词；站点还发布 llms.txt 和 llms-full.txt，列出每个组件及其用法。完整类型的属性为 Copilot、Cursor、Claude 等 AI 编码工具提供精确的约定，生成的代码因此与真实 API 一致。',
    },
    {
      q: '使用什么许可证？',
      a: 'MIT。个人和商业用途均可免费使用，源码托管在 GitHub 上。',
    },
    {
      q: '与 shadcn-vue、Nuxt UI、PrimeVue 或 Vuetify 有何不同？',
      a: 'rei-kit 是可以随时升级的 npm 包，而不是复制进项目的代码，并提供一套按角色划分的 token 系统，可在运行时切换材质和调色板。PrimeVue 和 Vuetify 更大更老，组件更多，企业级功能更全；shadcn-vue 把源码交给你自己维护；Nuxt UI 围绕 Nuxt 构建。如果你想要 Tailwind 4、运行时主题切换和小巧无依赖的体积，就选 rei-kit。',
    },
  ],
  hero: {
    changeOne: '改一个属性，',
    everySurface: '处处随之而变。',
    sub: (count: number, button: string) =>
      `${count} 个适配 Tailwind CSS 4 的无障碍 Vue 3 组件。四种材质、十套通过 WCAG 检测的调色板和深色模式，同一份标记即可实现。一个按钮仅 ${button}。`,
    copyInstall: '复制安装命令',
    copied: '已复制',
    copyError: '复制失败',
    browse: '浏览组件 →',
    searchHint: '⌘K 搜索',
    stageCaption: '同一张卡片在四种材质下的样子：quiet、glass、brutal 和 soft。',
    tourPause: '暂停演示',
    tourPlay: '播放演示',
    pause: '暂停',
    play: '播放',
    palette: '调色板',
  },
  card: {
    name: 'Aiko Tanaka',
    greeting: '晚上好，Aiko',
    streak: '已连续学习 21 天',
    days21: '21 天',
    saved: '本月已保存',
    days: '天数',
    words: '单词',
    recall: '回忆',
    level: 'JLPT N4',
    progress: 'JLPT 进度',
    reminder: '每日提醒',
    save: '保存进度',
    undo: '撤销',
  },
  nav: {
    why: '为什么选 rei-kit',
    looks: '材质与调色板',
    effects: '动效',
    install: '安装',
    step1: '1. 安装',
    step2: '2. 引入样式',
    step3: '3. 使用组件',
    ai: 'AI 友好',
    faq: '常见问题',
  },
  install: {
    eyebrow: '安装',
    title: '三步安装 rei-kit。',
    step1: '添加包',
    step2: '引入样式',
    step3: '使用组件',
    guide: '阅读完整安装指南 →',
  },
  features: {
    title: '锋利如刃，',
    titleEnd: '轻盈如羽。',
    lead: (count: number, button: string, trio: string, all: string, css: string) =>
      `${count} 个组件。一个 BaseButton 的 JavaScript 仅 ${button}；按钮、输入框和模态框合计 ${trio}，全部组件 ${all}（压缩并 gzip，不含 Vue）。核心 CSS 为 ${css}，只付出一次。`,
    weightsLabel: '实测的 JavaScript 体积，压缩并 gzip',
    weightButton: 'BaseButton',
    weightTrio: '按钮 + 输入框 + 模态框',
    weightElement: 'Element Plus 中的同样三个',
    weightPrime: 'PrimeVue 中的同样三个',
    blocks: [
      {
        title: '从第一条提示词起就为 AI 而生',
        body: '每个组件页都有可直接粘贴给助手的 AI 提示词标签页，站点还提供 llms.txt 和 llms-full.txt。带类型的属性为 Copilot、Cursor 和 Claude 提供精确约定，生成的代码能直接通过编译，而不是靠猜。',
      },
      {
        title: 'TypeScript 与 JavaScript，同等支持',
        body: '每个示例都同时提供 TypeScript 和 JavaScript 版本。属性、事件和插槽都有完整类型，不含 any，自动补全和类型检查开箱即用。',
      },
      {
        title: '默认无障碍',
        body: '组件在键盘、焦点和标注方面遵循 WAI-ARIA 模式；浮层会锁定并归还焦点。每套调色板都在浅色和深色下检测过 WCAG AA 对比度，动效遵从 prefers-reduced-motion。',
      },
      {
        title: '一个属性切换外观',
        body: '在根元素上设置 data-material 和 data-palette，所有表面随之而变：quiet、玻璃拟态、新粗野主义或柔和，十套调色板，浅色或深色。无需改动组件，也无需扩展 Tailwind 配置。',
      },
    ],
    lightTitle: '轻，有实测为证',
    lightBody: (element: string, prime: string, trio: string) =>
      `在我们的基准测试中，同样三个组件在 Element Plus 中为 ${element}，在 PrimeVue 中为 ${prime}，而在这里只有 ${trio}。`,
  },
  ai: {
    badge: 'AI / LLM',
    title: '100% 对 AI/LLM 友好的现代组件库',
    pitch:
      '每个组件都带有写给下一位读者（无论是人还是模型）的 JSDoc，因此生成的代码使用真实的属性，而不是靠猜。',
    hoverTitle: '在编辑器中悬停 BaseCombobox',
    hoverLabel: '悬停 BaseCombobox 时显示的 JSDoc',
    points: [
      '每个示例都是真实文件，按组件属性做过类型检查，再复制进编辑器悬停时显示的 JSDoc。',
      '每个组件页都有 AI 提示词标签页：一个目标，以及由它生成、可直接粘贴给助手的提示词。',
      '站点提供 llms.txt 和 llms-full.txt：一份地图，外加每个组件的一句话摘要。',
    ],
    goalLabel: '你要构建什么？',
    promptLabel: '提示词',
    copyPrompt: '复制提示词',
    copied: '已复制',
    openInClaude: '在 Claude 中打开',
    newTab: '（在新标签页打开）',
    note: '在你的浏览器中生成。点击之前不会向任何地方发送内容。',
  },
  evidence: {
    label: '实测',
    title: '用得越多，相对越小。',
    lead: '任何组件库在演示里都很小。而这个库是一份扁平的样式表加按组件拆分的 JavaScript，所以第十个组件几乎不增加体积——与把样式打进 JavaScript 的组件库恰好相反。下面是真实界面上的结果：十个组件，按各家文档推荐的方式打包。',
    chartLabel: '各组件库在十个组件时的总打包体积',
    smaller:
      '三个组件时小四分之一；十个组件时{strong}。多用七个组件，本库只增加约 5 KB，其他库则增加 60 到 125 KB，因为这里只有 JavaScript 在增长。',
    smallerStrong: (times: string) => `小 ${times} 倍`,
    drawn:
      '图表由本套件自己的 {chart} 绘制，数据来自 {file} 写出的文件。图下方有对应的表格，坐标从零开始，若数字与已发布版本不符，测试就会失败。',
    numbersTitle: '两种情形的数据',
    colKit: '组件库',
    colJs: 'JavaScript',
    colCss: 'CSS',
    colTotal: '合计',
    caption: (suite: string) => `各组件库的打包体积 — ${suite}`,
    caveat:
      '三个组件是{least}于扁平样式表的情形，本库依然胜出。十个以上尚未测量，而且测的是导入十个组件，并非应用真正使用它们。十个组件一行用的是 {dataTable} 而不是更简单的 {baseTable}，因为其他库自带数据表格，可比的是较重的那一个。你可以自己运行：{command}。测量日期：{date}。',
    least: '最不利',
    cssTitle: (size: string) => `固定的 ${size} 用在哪里`,
    cssBody:
      '几乎全部集中在一个文件里：每个组件的样式，整体交付。这就是只用三个组件的应用所带的体积，而用到九十个组件的应用也不会再多付。',
    donutLabel: 'mobile.css 预设的构成',
    stylesheet: {
      components: '组件样式',
      tokens: 'Token 与工具类',
      palettes: '十套调色板，含两种模式',
      motion: '动效',
      materials: '四种材质',
    },
    a11yTitle: '它不空谈无障碍',
    a11yLead:
      '它靠的是会亮红灯的检查，并且每一项都通过“故意破坏被守护的东西”来验证。下面从 1,333 项中挑三项，看看它们是什么样的：',
    headline: [
      {
        what: '阿拉伯语下按 ArrowLeft 必须向前移动',
        why: '曾有十个组件在内部倒着走，而它能通过类型检查、能渲染、也能通过 axe',
      },
      {
        what: '每个示例都在展开状态下审计，而不只是收起状态',
        why: '菜单、对话框和组合框列表，恰恰是 ARIA 所在之处',
      },
      {
        what: '把真实的 tarball 安装进三个应用',
        why: '发布之前，在它们各自的测试套件中全部跑一遍',
      },
    ],
    restTitle: '其余各项，以及尚未测量的部分',
    guards: [
      '每个文件一个用例，读取所有样式表，查找会偏向某一侧的属性（例如本应写 `padding-inline-start` 却写了 `padding-left`），以及没有从右到左对应写法的单侧渐变。首次运行就发现了 61 处。',
      '每个控件一个用例，在从右到左的文档中按 ArrowLeft，并断言它向前移动。曾有十个组件在内部倒着走：能通过类型检查、能渲染、也能通过 axe，只有读阿拉伯语的人才看得出来。',
      '对每个用法示例运行 axe，并在每个示例展开后再运行一次。菜单、对话框和组合框列表恰恰是 ARIA 所在之处，只审计收起状态对它们毫无意义。',
      '读取每个组件，检查是否有焦点环。缺了它照样能编译、能渲染，并通过项目里的其他所有检查。',
      '每个组件一个用例检查十六进制色值，另一个检查填充角色上的 `text-white`。这两种颜色调色板都无法跟随，而白色在本套件自己的警告色上只有 2.3:1。',
      '列出全部六个入口的每一个运行时导出。一个套件少了某个内部无人调用的导出，照样能顺利编译。',
      '若某个组件没有用法示例、没有描述或没有行为测试，就会失败。文档不可能落后于包。',
      '打包真实的 tarball，安装到三个独立应用中，并运行各自的完整检查。这是唯一一项像应用一样导入该包的检查。',
    ],
    notMeasuredTitle: '尚未测量的部分。',
    notMeasured:
      '{strong}这些检查运行在 jsdom 中，而 jsdom 没有布局，所以对比度和焦点顺序无从检测：两者对应的 axe 规则被关闭，而不是悄悄通过，调色板则改为通过测量配色组合来检查。这需要真实的浏览器，在它出现之前，本页如实说明。',
  },
}
