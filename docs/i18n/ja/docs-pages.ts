/** Each docs page's title, summary and section labels, in `DOC_PAGES` order. */
export default {
  install: {
    title: 'インストール',
    summary: '空のフォルダーから、最初のテーマ付き画面まで。',
    sections: {
      'install-package': 'パッケージをインストール',
      'runs-on': '動作環境',
      start: 'はじめに',
      requirements: '動作環境',
      'step-create': '1. Vue アプリを作成',
      'step-tailwind': '2. Tailwind CSS 4 を追加',
      'step-kit': '3. rei-kit を追加',
      'step-styles': '4. スタイルをインポート',
      'step-use': '5. コンポーネントを使う',
      'step-screen': '6. 画面を作る',
      'make-it-yours': '自分好みにする',
    },
  },
  conventions: {
    title: '規約',
    summary: '3 つのコンポーネントを覚えれば、残りは予想できます。',
    sections: {
      rules: 'ルール',
    },
  },
  theming: {
    title: 'テーマ設定',
    summary: 'マテリアル、パレット、モード。そして一部分だけを上書きする方法。',
    sections: {
      axes: '3 つの軸',
      'axes-materials': 'マテリアル',
      'axes-palettes': 'パレット',
      'axes-live-h': '3 つの軸をライブで確認',
      override: 'コンポーネントをひとつだけ上書き',
    },
  },
  motion: {
    title: 'モーション',
    summary: '意図をもって動くものたちと、動きを減らす設定での挙動。',
    sections: {
      motion: 'パーツ',
      'motion-ticker': 'NumberTicker',
      'motion-count': 'CountUp',
      'motion-rotate': 'TextRotate',
      'motion-type': 'TypeWriter',
      'motion-reveal': 'BaseReveal',
      'motion-marquee': 'BaseMarquee',
      'motion-shimmer': 'Shimmer',
      'motion-text-shimmer': 'TextShimmer',
      'motion-attention': 'Attention',
      reduced: '動きを減らす設定',
    },
  },
  accessibility: {
    title: 'アクセシビリティ',
    summary: 'WCAG AA 準拠のパレットと、テスト済みの APG キーボード操作。',
    sections: {
      what: '対応範囲',
    },
  },
  performance: {
    title: 'サイズと速度',
    summary: '使うほど、相対的に小さくなります。',
    sections: {
      evidence: '計測結果',
      'evidence-css': 'CSS の内訳',
      'evidence-a11y': '保証しないこと',
    },
  },
  rtl: {
    title: '右から左への表示',
    summary: '矢印キーを含め、すべてのコンポーネントが反転します。',
    sections: {
      try: '試してみる',
    },
  },
  check: {
    title: 'セットアップの確認',
    summary: 'コンポーネントのスタイルが当たらない原因を調べます。',
    sections: {
      run: 'チェックを実行',
    },
  },
}
