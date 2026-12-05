/** 每个文档页的标题、一句话摘要和各节标签，按 slug 与节 id 组织。 */
export default {
  install: {
    title: '安装',
    summary: '从空文件夹到第一个带主题的界面。',
    sections: {
      'install-package': '安装包',
      'runs-on': '运行环境',
      start: '快速开始',
      requirements: '运行环境',
      'step-create': '1. 创建 Vue 应用',
      'step-tailwind': '2. 添加 Tailwind CSS 4',
      'step-kit': '3. 添加 rei-kit',
      'step-styles': '4. 引入样式',
      'step-use': '5. 使用组件',
      'step-screen': '6. 构建界面',
      'make-it-yours': '打造属于你的样子',
    },
  },
  conventions: {
    title: '约定',
    summary: '学会三个组件，就能推知其余。',
    sections: {
      rules: '规则',
    },
  },
  theming: {
    title: '主题',
    summary: '材质、调色板与模式，以及如何覆盖单个部分。',
    sections: {
      axes: '三条轴',
      'axes-materials': '材质',
      'axes-palettes': '调色板',
      'axes-live-h': '三者实时联动',
      override: '覆盖单个组件',
    },
  },
  motion: {
    title: '动效',
    summary: '该动的地方才动，以及减少动效时会发生什么。',
    sections: {
      motion: '组成部分',
      'motion-ticker': 'NumberTicker',
      'motion-count': 'CountUp',
      'motion-rotate': 'TextRotate',
      'motion-type': 'TypeWriter',
      'motion-reveal': 'BaseReveal',
      'motion-marquee': 'BaseMarquee',
      'motion-shimmer': 'Shimmer',
      'motion-text-shimmer': 'TextShimmer',
      'motion-attention': '注意力效果',
      reduced: '减少动效',
    },
  },
  accessibility: {
    title: '无障碍',
    summary: 'WCAG AA 调色板，APG 键盘模式，均经过测试。',
    sections: {
      what: '覆盖范围',
    },
  },
  performance: {
    title: '体积与速度',
    summary: '用得越多，相对越小。',
    sections: {
      evidence: '实测',
      'evidence-css': 'CSS 用在哪里',
      'evidence-a11y': '它不宣称什么',
    },
  },
  rtl: {
    title: '从右到左',
    summary: '每个组件都会镜像，方向键也不例外。',
    sections: {
      try: '试一试',
    },
  },
  check: {
    title: '检查你的配置',
    summary: '找出组件渲染后没有样式的原因。',
    sections: {
      run: '运行检查',
    },
  },
} as Record<string, { title: string; summary: string; sections: Record<string, string> }>
