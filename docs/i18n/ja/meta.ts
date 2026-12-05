import { SIZE, kb } from '../../sizes.ts'

/**
 * What a search result and a link preview show: title and description per
 * route, the breadcrumb names, and the crawler-only summary on the home page.
 */
export default {
  home: {
    title: 'rei-kit — Vue 3 コンポーネントライブラリ｜Tailwind CSS 4 対応',
    description: `AI と相性のよいモダンな Vue UI キット。Tailwind CSS 4 向けのアクセシブルな Vue 3 コンポーネントを 123 個収録。全 prop に JSDoc、llms.txt、TypeScript ファースト、ボタンは ${kb(SIZE.button)}。4 つのマテリアル、WCAG 準拠の 10 パレット、ダークモード対応。`,
  },
  components: {
    title: '全 123 個の Vue 3 コンポーネント一覧 — rei-kit',
    description:
      'rei-kit のコンポーネントをカテゴリ別に一覧。フォーム、オーバーレイ、ナビゲーション、データテーブルとチャート、モーション、アプリシェルまで。すべてアクセシブルで型付き、Tailwind CSS 4 向けにロールでテーマ化されます。',
    crumb: 'コンポーネント',
  },
  themes: {
    title: 'テーマ: マテリアルとパレット — rei-kit',
    description:
      'quiet、glass、brutal、soft の 4 つのマテリアルと、ライト・ダーク両対応の WCAG AA 準拠 10 パレット。ライブでプレビューでき、属性ひとつで Vue コンポーネントライブラリ全体の見た目を切り替えられます。',
    crumb: 'テーマ',
  },
  docs: {
    crumb: 'ドキュメント',
    title: (page: string) => `${page} — rei-kit ドキュメント`,
    description: (summary: string) =>
      `${summary} アクセシブルな Vue 3 と Tailwind CSS 4 のコンポーネントライブラリ、rei-kit のドキュメントです。`,
  },
  notFound: {
    title: 'ページが見つかりません — rei-kit',
    description:
      'このページは存在しません。代わりに rei-kit の Vue 3 コンポーネントをご覧ください。',
  },
  /** The home page's static summary, for crawlers that run no JavaScript. Plain text; links are added around it. */
  crawl: {
    whyTitle: 'rei-kit を選ぶ理由',
    why: (count: number) =>
      `Tailwind CSS 4 向けの Vue 3 UI キットです。色ではなくロールでテーマ化するので、型付きの ${count} 個のコンポーネントと、互いに独立した 3 つの軸だけで構成されます。更新できる npm パッケージで、ランタイム依存はなく、Nuxt や Vite で SSR にも安全に使えます。`,
    materialsTitle: '4 つのマテリアル: quiet、グラスモーフィズム、ネオブルータリズム、soft',
    materials:
      'ルート要素に data-material を設定すると、すべてのサーフェスがまとめて変わります。フラットな quiet のカード、すりガラス調のグラスモーフィズム、角ばったネオブルータリズム、やわらかな影の soft。コンポーネントの prop は変わりません。',
    materialsLink: 'マテリアルをプレビュー',
    palettesTitle: 'ライト・ダーク両対応、WCAG 準拠の 10 パレット',
    palettes:
      'data-palette を設定すると、10 種類のパレットから選べます。どのパレットも、ライトとダークの両モードで WCAG AA のコントラストを確認済みです。',
    palettesLink: 'テーマのドキュメント',
    a11yTitle: '標準でアクセシブルな Vue コンポーネント',
    a11y: 'キーボード操作、フォーカス管理、ARIA ラベルは WAI-ARIA のパターンに沿っています。モーションは prefers-reduced-motion を尊重します。',
    a11yLink: 'アクセシビリティのドキュメント',
    installTitle: '3 ステップで rei-kit をインストール',
    install:
      'pnpm add rei-kit を実行し、tailwindcss とキットの tokens.css、materials.css、palettes.css をインポートして、コンポーネントを使います。',
  },
}
