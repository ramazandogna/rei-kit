/**
 * 文档页的文字，按页面 slug 组织，另有约定表。
 * `{name}` 标出模板放入代码或链接的位置（见 `T.vue`）。
 * `conventions.rules` 的顺序与 `docs/conventions.ts` 中的 `CONVENTIONS` 一致；
 * 规则中的一对反引号表示代码。
 */
export default {
  common: {
    docsNav: '文档',
    onThisPage: '本页内容',
    eyebrow: '文档',
    pagesNav: '文档页面',
    previous: '上一页',
    next: '下一页',
  },
  install: {
    installTitle: '安装包',
    installIntro:
      '已经在用 Vue 3.5 和 Tailwind CSS 4？只需这一行，再加上{styles}。如果从空文件夹开始，请按下面的步骤操作。',
    stylesLink: '两行样式导入',
    runsOnTitle: '运行环境',
    platform: (vue: string, tailwind: string): string[] => [
      `Vue ${vue}（组合式 API）`,
      `Tailwind CSS ${tailwind}（Vite 插件）`,
      'TypeScript（自带类型）与 JavaScript（API 相同）',
      'SSR 与预渲染',
      'MIT 许可证',
    ],
  },
  conventions: {
    rulesTitle: '规则',
    rulesIntro: '每个组件都遵循同样的几条规则，所以你没用过的组件，API 大半也和用过的一样。',
    rules: [
      {
        topic: '尺寸',
        rule: '`size` 属性接受 `sm`、`md` 或 `lg`，默认是 `md`。表单控件最大到 `md`；`BaseButton` 另有 `xs`，用于紧凑的操作。',
      },
      {
        topic: '值',
        rule: '每个持有值的控件都通过 `v-model` 接收它。第二个值使用具名模型，例如 `v-model:expanded` 或 `v-model:sort`。',
      },
      {
        topic: '打开',
        rule: '每个浮层都用 `v-model` 打开，模型为 `false` 或未提供时处于关闭状态。按 Escape 或点击遮罩会自动把它设回 `false`。',
      },
      {
        topic: '文字',
        rule: '套件本身不带任何文字。所有内置文字都以 `Label` 结尾的属性传入（`closeLabel`、`emptyLabel`、`nextLabel`），且已翻译好。`label` 是无障碍名称，`title` 是可见的标题。',
      },
      {
        topic: '状态色调',
        rule: '报告状态的组件从同一组值中取 `tone`：`neutral`、`primary`、`info`、`success`、`warning`、`danger`，每个组件只接受其中合理的几种。',
      },
      {
        topic: '数据色调',
        rule: '图表和数据标记改用主题的颜色角色，取自 `primary`、`accent`、`positive`、`warning`、`negative` 和 `ink`。',
      },
      {
        topic: '状态',
        rule: '`disabled` 禁用控件。`loading` 表示控件在等待自己的操作；`busy` 表示整个表单或数据流在等待，并把这一等待传给内部的每个控件。',
      },
      {
        topic: '样式',
        rule: '颜色、圆角和阴影都是角色，而非具体值：`bg-primary`、`rounded-card`、`rounded-pill`。在 `@theme` 中改一个角色，所有组件随之而变。',
      },
      {
        topic: '只要行为，不要外观',
        rule: '包装原生元素的组件接受 `variant="unstyled"`：保留行为、焦点和 ARIA，去掉样式。',
      },
    ],
  },
  motion: {
    reducedTitle: '减少动效',
    reducedBody:
      '所有会动的东西都会检查 {query}。计数器直接显示最终值，跑马灯停止，轮换文字只保留一个词，效果则渲染静态帧。除非你用 {loop} 主动开启，否则没有任何动画会持续超过五秒。',
  },
  accessibility: {
    whatTitle: '覆盖范围',
    whatLead: 'WCAG AA 调色板，APG 键盘模式，均经过测试。',
    whatBody:
      '每一组调色板配色在发布之前，都在浅色和深色下测量过。键盘模式遵循 WAI-ARIA 实践指南。这是一个组件库，而不是对你产品的承诺：用无障碍的部件搭出来的应用仍可能无法无障碍使用，所以请用键盘和屏幕阅读器测试。',
  },
  performance: {},
  rtl: {
    tryTitle: '试一试',
    switchLabel: '从右到左',
    nameLabel: '姓名',
    namePlaceholder: 'Aiko',
    nextButton: '下一步',
    body: '组件使用逻辑属性，表示“下一个”的按键则通过套件的辅助函数做镜像处理。',
  },
  check: {
    runTitle: '运行检查',
    runBody:
      '组件渲染出来没有样式，几乎总是因为缺少导入，或缺少 {source} 这一行。{fn} 会读取你的 CSS 和套件的 token，并指出问题所在。',
  },
}
