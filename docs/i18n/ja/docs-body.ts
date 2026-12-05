/**
 * The words of the docs pages, by page slug, and the conventions table.
 * `{name}` marks where the template puts code or a link (see `T.vue`).
 * `conventions.rules` follows the order of `CONVENTIONS` in `docs/conventions.ts`;
 * a backtick pair in a rule marks code.
 */
export default {
  common: {
    docsNav: 'ドキュメント',
    onThisPage: 'このページの内容',
    eyebrow: 'ドキュメント',
    pagesNav: 'ドキュメントのページ',
    previous: '前へ',
    next: '次へ',
  },
  install: {
    installTitle: 'パッケージをインストール',
    installIntro:
      'すでに Vue 3.5 と Tailwind CSS 4 を使っていますか？ この 1 行と{styles}だけで始められます。空のフォルダーから始める場合は、以下の手順に沿って進めてください。',
    stylesLink: '2 つのスタイルのインポート',
    runsOnTitle: '動作環境',
    platform: (vue: string, tailwind: string): string[] => [
      `Vue ${vue}（Composition API）`,
      `Tailwind CSS ${tailwind}（Vite プラグイン）`,
      'TypeScript（型定義を同梱）と JavaScript（同じ API）',
      'SSR とプリレンダリング',
      'MIT ライセンス',
    ],
  },
  conventions: {
    rulesTitle: 'ルール',
    rulesIntro:
      'すべてのコンポーネントが同じ少数のルールに従っています。まだ使っていないコンポーネントでも、API はほとんど使い慣れたものと同じです。',
    rules: [
      {
        topic: 'サイズ',
        rule: '`size` prop は `sm`、`md`、`lg` を受け取り、デフォルトは `md` です。フォームコントロールは `md` までで、`BaseButton` だけがコンパクトな操作向けに `xs` を追加します。',
      },
      {
        topic: '値',
        rule: '値を持つコントロールは、すべて `v-model` で値を受け取ります。2 つ目の値には、`v-model:expanded` や `v-model:sort` のような名前付きモデルを使います。',
      },
      {
        topic: '開閉',
        rule: 'オーバーレイはすべて `v-model` で開きます。モデルが `false` または未指定のときは閉じています。Escape キーとスクリムのクリックで、自動的に `false` に戻ります。',
      },
      {
        topic: 'テキスト',
        rule: 'キットは文言を一切同梱しません。組み込みのテキストはすべて `Label` で終わる prop（`closeLabel`、`emptyLabel`、`nextLabel`）として、翻訳済みの状態で渡します。`label` はアクセシブルな名前、`title` は画面に表示する見出しです。',
      },
      {
        topic: 'ステータスのトーン',
        rule: 'ステータスを表すコンポーネントは、共通のセット（`neutral`、`primary`、`info`、`success`、`warning`、`danger`）から `tone` を受け取ります。どれを受け付けるかはコンポーネントごとに異なります。',
      },
      {
        topic: 'データのトーン',
        rule: 'チャートやデータのマークは、代わりにテーマのカラーロール（`primary`、`accent`、`positive`、`warning`、`negative`、`ink`）を受け取ります。',
      },
      {
        topic: '状態',
        rule: '`disabled` はコントロールを無効にします。`loading` はコントロール自身の操作の待機中、`busy` はフォーム全体やストリーム全体の待機中を表し、内側のすべてのコントロールに待機状態を伝えます。',
      },
      {
        topic: 'スタイル',
        rule: '色、角丸、影は値ではなくロールで指定します。`bg-primary`、`rounded-card`、`rounded-pill` などです。`@theme` でロールを変えれば、すべてのコンポーネントが追従します。',
      },
      {
        topic: '見た目なしの振る舞い',
        rule: 'ネイティブ要素をラップするコンポーネントは `variant="unstyled"` を受け取ります。振る舞い、フォーカス、ARIA はそのまま残り、装飾だけがなくなります。',
      },
    ],
  },
  motion: {
    reducedTitle: '動きを減らす設定',
    reducedBody:
      '動くものはすべて{query}を確認します。カウンターは最終値を表示し、マーキーは停止し、切り替わるテキストは 1 語で止まり、エフェクトは静止したフレームを描画します。{loop}で明示的に指定しない限り、5 秒を超えて続くアニメーションはありません。',
  },
  accessibility: {
    whatTitle: '対応範囲',
    whatLead: 'WCAG AA 準拠のパレットと、テスト済みの APG キーボード操作。',
    whatBody:
      'すべてのパレットの組み合わせは、出荷前にライトとダークの両方で測定されます。キーボード操作は WAI-ARIA Authoring Practices に沿っています。これはあくまでキットであり、お使いのプロダクトの保証ではありません。アクセシブルな部品で作ったアプリでも、アクセシブルでなくなることはあります。キーボードとスクリーンリーダーで必ず確認してください。',
  },
  performance: {},
  rtl: {
    tryTitle: '試してみる',
    switchLabel: '右から左',
    nameLabel: '名前',
    namePlaceholder: 'アイコ',
    nextButton: '次へ',
    body: 'コンポーネントは論理プロパティを使っています。「次へ」を意味するキーは、キットのヘルパーを通じて反転します。',
  },
  check: {
    runTitle: 'チェックを実行',
    runBody:
      'コンポーネントのスタイルが当たらない場合、ほとんどはインポートの漏れか、{source} の行の不足が原因です。{fn} があなたの CSS とキットのトークンを読み取り、問題を特定します。',
  },
}
