import { SIZE, kb } from '../../sizes.ts'

/**
 * The home page's words that are said twice: by the app, and in the static
 * HTML a crawler reads before hydration (`scripts/prerender-docs.mjs`, which
 * also turns the FAQ into FAQPage JSON-LD). Every claim is backed by the
 * README, the tests or bench/results.json.
 */
export default {
  h1: 'Tailwind CSS 4 向けのアクセシブルな Vue 3 コンポーネントライブラリ',
  faqTitle: 'よくある質問',
  faq: [
    {
      q: 'rei-kit とは何ですか？',
      a: 'rei-kit は、Tailwind CSS 4 向けのオープンソースの Vue 3 コンポーネントライブラリ兼デザインシステムです。すべてのコンポーネントが色ではなくロールでテーマ化されているので、4 つのマテリアル（quiet、グラスモーフィズム、ネオブルータリズム、soft）、10 のパレット、ライト／ダークモードが、同じマークアップのまま機能します。',
    },
    {
      q: 'Tailwind CSS 4 に対応していますか？',
      a: 'はい。対象は Tailwind CSS 4 のみです。tailwindcss に続けて、キットの tokens.css、materials.css、palettes.css をインポートします。トークンは素の CSS カスタムプロパティなので、拡張すべき Tailwind の設定はありません。Tailwind 3 と Vue 2 には対応していません。',
    },
    {
      q: 'Nuxt やサーバーサイドレンダリングで使えますか？',
      a: 'はい。Nuxt では通常の Vue 依存パッケージとして扱えます。いつもどおり rei-kit からコンポーネントをインポートしてください。すべてのコンポーネントは SSR セーフで、各コンポーネントをサーバーで描画するテストもあります。Nuxt モジュールはなく、必要ありません。',
    },
    {
      q: 'コンポーネントのアクセシビリティはどの程度ですか？',
      a: 'キーボード操作、フォーカス、ラベル付けは WAI-ARIA のパターンに沿っています。すべてのパレットは、ライトとダークの両方で WCAG AA のコントラストを確認済みです。オーバーレイはフォーカスを閉じ込めて、閉じると元に戻します。モーションは prefers-reduced-motion の設定でオフになります。',
    },
    {
      q: 'テーマはどう切り替えますか？',
      a: 'ルート要素に属性をひとつ設定するだけです。data-material でマテリアル、data-palette でパレット、dark クラスでモードを選びます。コンポーネントの変更は不要で、すべてのサーフェスが追従します。',
    },
    {
      q: 'サイズはどのくらいですか？ ツリーシェイキングできますか？',
      a: `各コンポーネントは独立したツリーシェイク可能なモジュールで、ランタイム依存はありません。Vue を除き、minify と gzip をかけて計測すると、ボタンは JavaScript で ${kb(SIZE.button)}、ボタン・入力欄・モーダルの 3 つで ${kb(SIZE.trio)}、全コンポーネントで ${kb(SIZE.all)} です。共通のコア CSS は ${kb(SIZE.css)} で、何をインポートしても一度だけ支払えば済みます。`,
    },
    {
      q: 'rei-kit は AI に対応していますか？',
      a: 'はい。すべてのコンポーネントページに、そのまま貼り付けられる AI プロンプトのタブがあり、サイトは全コンポーネントとその使い方をまとめた llms.txt と llms-full.txt を公開しています。prop に完全な型が付いているので、Copilot、Cursor、Claude などの AI コーディングツールが正確な仕様を把握でき、生成されるコードが実際の API と一致します。',
    },
    {
      q: 'ライセンスは何ですか？',
      a: 'MIT です。個人でも商用でも無料で使え、ソースは GitHub で公開されています。',
    },
    {
      q: 'shadcn-vue、Nuxt UI、PrimeVue、Vuetify とはどう違いますか？',
      a: 'rei-kit はコードをコピーして取り込むのではなく、更新できる npm パッケージです。マテリアルとパレットを実行時に切り替えられる、ロールベースのトークン体系をひとつだけ備えています。PrimeVue や Vuetify は、より大規模で歴史があり、コンポーネント数もエンタープライズ向けの機能も豊富です。shadcn-vue はソースを自分のものとして持てます。Nuxt UI は Nuxt を前提に作られています。Tailwind 4、実行時のテーマ切り替え、依存のない小さなフットプリントを求めるなら rei-kit が向いています。',
    },
  ],
  hero: {
    changeOne: '属性をひとつ変えるだけ。',
    everySurface: 'すべてが、それに従う。',
    sub: (count: number, button: string) =>
      `Tailwind CSS 4 向けのアクセシブルな Vue 3 コンポーネントを ${count} 個収録。4 つのマテリアル、WCAG 準拠の 10 パレット、ダークモードを、同じマークアップで切り替えられます。ボタンは ${button}。`,
    copyInstall: 'インストールコマンドをコピー',
    copied: 'コピーしました',
    copyError: 'コピーできませんでした',
    browse: 'コンポーネントを見る →',
    searchHint: '⌘K で検索',
    stageCaption: '同じカードを 4 つのマテリアル（quiet、glass、brutal、soft）で表示しています。',
    tourPause: 'ツアーを一時停止',
    tourPlay: 'ツアーを再生',
    pause: '一時停止',
    play: '再生',
    palette: 'パレット',
  },
  card: {
    name: '田中 愛子',
    greeting: 'こんばんは、愛子さん',
    streak: '連続学習 21 日目',
    days21: '21 日',
    saved: '今月の貯金',
    days: '日数',
    words: '単語',
    recall: '想起',
    level: 'JLPT N4',
    progress: 'JLPT の進捗',
    reminder: '毎日のリマインダー',
    save: '進捗を保存',
    undo: '元に戻す',
  },
  nav: {
    why: 'rei-kit を選ぶ理由',
    looks: 'マテリアルとパレット',
    effects: 'エフェクト',
    install: 'インストール',
    step1: '1. インストール',
    step2: '2. スタイルをインポート',
    step3: '3. コンポーネントを使う',
    ai: 'AI フレンドリー',
    faq: 'FAQ',
  },
  install: {
    eyebrow: 'インストール',
    title: '3 ステップで rei-kit をインストール。',
    step1: 'パッケージを追加',
    step2: 'スタイルをインポート',
    step3: 'コンポーネントを使う',
    guide: 'インストールガイドを読む →',
  },
  features: {
    title: '剃刀のように鋭く。',
    titleEnd: ' 羽のように軽く。',
    lead: (count: number, button: string, trio: string, all: string, css: string) =>
      `${count} 個のコンポーネント。BaseButton の JavaScript は ${button}、ボタン・入力欄・モーダルの 3 つで ${trio}、全コンポーネントで ${all} です（minify・gzip 後、Vue を除く）。コア CSS は ${css} で、一度だけ支払えば済みます。`,
    weightsLabel: 'JavaScript の実測サイズ（minify・gzip 後）',
    weightButton: 'BaseButton',
    weightTrio: 'ボタン + 入力欄 + モーダル',
    weightElement: 'Element Plus の同じ 3 つ',
    weightPrime: 'PrimeVue の同じ 3 つ',
    blocks: [
      {
        title: '最初のプロンプトから AI に対応',
        body: 'すべてのコンポーネントページに、アシスタントへそのまま貼り付けられる AI プロンプトのタブがあり、サイトは llms.txt と llms-full.txt も配信しています。型付きの prop が Copilot、Cursor、Claude に正確な仕様を伝えるので、生成されたコードは推測ではなく、きちんとコンパイルできます。',
      },
      {
        title: 'TypeScript も JavaScript も、同等にサポート',
        body: 'すべてのサンプルを TypeScript と JavaScript の両方で掲載しています。props、emits、slots は any を使わず完全に型付けされているので、補完と型チェックがそのまま使えます。',
      },
      {
        title: '標準でアクセシブル',
        body: 'コンポーネントは、キーボード、フォーカス、ラベル付けについて WAI-ARIA のパターンに沿っており、オーバーレイはフォーカスを閉じ込めて元に戻します。すべてのパレットは、ライトとダークの両方で WCAG AA のコントラストを確認済みです。モーションは prefers-reduced-motion を尊重します。',
      },
      {
        title: '属性ひとつで、見た目が変わる',
        body: 'ルート要素に data-material と data-palette を設定すると、すべてのサーフェスが追従します。quiet、グラスモーフィズム、ネオブルータリズム、soft を、10 のパレット、ライト・ダークと自由に組み合わせられます。コンポーネントの変更も、拡張すべき Tailwind の設定もありません。',
      },
    ],
    lightTitle: '軽さを、実測で',
    lightBody: (element: string, prime: string, trio: string) =>
      `私たちのベンチマークでは、同じ 3 つのコンポーネントが Element Plus で ${element}、PrimeVue で ${prime} かかるのに対し、rei-kit では ${trio} です。`,
  },
  ai: {
    badge: 'AI / LLM',
    title: '100% AI/LLM フレンドリーなモダン UI キット',
    pitch:
      'すべてのコンポーネントに、次に読む人（人間でもモデルでも）のために書かれた JSDoc が付いています。生成されるコードは、推測ではなく実際の prop を使います。',
    hoverTitle: 'エディターで BaseCombobox にホバー',
    hoverLabel: 'BaseCombobox のホバーで表示される JSDoc',
    points: [
      'すべてのサンプルは実在するファイルで、コンポーネントの props に対して型チェックされ、エディターのホバーに表示される JSDoc にコピーされます。',
      'すべてのコンポーネントページに AI プロンプトのタブがあります。作りたいものを選ぶと、アシスタントにそのまま貼り付けられるプロンプトが作られます。',
      'サイトは llms.txt と llms-full.txt を配信しています。全コンポーネントの地図と、1 行の要約です。',
    ],
    goalLabel: '何を作りますか？',
    promptLabel: 'プロンプト',
    copyPrompt: 'プロンプトをコピー',
    copied: 'コピーしました',
    openInClaude: 'Claude で開く',
    newTab: '（新しいタブで開きます）',
    note: 'ブラウザー内で生成されます。クリックするまで、何も送信されません。',
  },
  evidence: {
    label: '計測結果',
    title: '使うほど、相対的に小さくなる。',
    lead: 'どんなキットもデモでは小さく見えます。このキットは、固定サイズのスタイルシートとコンポーネントごとの JavaScript でできているので、10 個目のコンポーネントはほとんどコストがかかりません。スタイルを JavaScript の中に抱えるキットとは、逆の形です。実際の画面で見てみましょう。10 個のコンポーネントを、各キット自身のドキュメントどおりの設定でバンドルしたものです。',
    chartLabel: '10 コンポーネント時の合計バンドルサイズ（キット別）',
    smaller:
      '3 コンポーネントの時点で 4 分の 1 小さく、{strong}。さらに 7 個のコンポーネントを足しても、このキットは約 5 KB しか増えませんが、他のキットは 60〜125 KB 増えます。ここでは JavaScript だけが増えるからです。',
    smallerStrong: (times: string) => `10 個では ${times} 倍小さくなります`,
    drawn:
      'キット自身の{chart}で、{file}が書き出すファイルから描いています。裏には表があり、軸はゼロから始まり、数値が公開版と一致しなければテストが失敗します。',
    numbersTitle: '2 つのケースの数値',
    colKit: 'キット',
    colJs: 'JavaScript',
    colCss: 'CSS',
    colTotal: '合計',
    caption: (suite: string) => `キット別のバンドルサイズ — ${suite}`,
    caveat:
      '3 コンポーネントは、固定サイズのスタイルシートにとって{least}ケースですが、それでもこのキットが勝っています。10 個より先は計測していません。また、これはコンポーネントをインポートしただけの数値で、アプリが実際に使った結果ではありません。10 コンポーネントの行では、シンプルな {baseTable} ではなく {dataTable} を使っています。他のキットはデータグリッドを備えており、比較できるのはより重いほうだからです。ご自身でも実行できます: {command}。計測日: {date}。',
    least: '最も不利な',
    cssTitle: (size: string) => `固定の ${size} の中身`,
    cssBody:
      'ほぼすべてが 1 つのファイルです。全コンポーネントのスタイルを、丸ごと配信しています。3 つのコンポーネントを使うアプリが負担するのはこれで、90 個使うアプリでも、二度と追加で払うことはありません。',
    donutLabel: 'mobile.css プリセットの内訳',
    stylesheet: {
      components: 'コンポーネントのスタイル',
      tokens: 'トークンとユーティリティ',
      palettes: '10 のパレット（両モード）',
      motion: 'モーション',
      materials: '4 つのマテリアル',
    },
    a11yTitle: 'アクセシブルだとは主張しません',
    a11yLead:
      'その代わりに、失敗すると赤くなるチェックがあり、どれも守る対象をわざと壊して検証しています。1,333 件のうち 3 つを挙げて、どんな種類のものかをお見せします。',
    headline: [
      {
        what: 'アラビア語で ArrowLeft を押したら、前へ進むこと',
        why: '10 個のコンポーネントが逆向きに進んでいましたが、型チェックも描画も axe も通っていました',
      },
      {
        what: 'すべてのサンプルを、閉じた状態だけでなく開いた状態でも監査',
        why: 'メニュー、ダイアログ、コンボボックスのリストこそ、ARIA が使われる場所です',
      },
      {
        what: '実際の tarball を、3 つのアプリにインストール',
        why: 'リリース前に、3 つのアプリそれぞれのテストスイートを、すべてこれに対して実行します',
      },
    ],
    restTitle: 'そのほかのチェックと、まだ計測していないこと',
    guards: [
      'ファイルごとに 1 ケース。すべてのスタイルシートを読み、片側を指すプロパティ（`padding-inline-start` のつもりの `padding-left` など）や、右から左用の対応がない片側だけのグラデーションを探します。初回の実行で 61 件が見つかりました。',
      'コントロールごとに 1 ケース。右から左の文書で ArrowLeft を押し、前へ進むことを確認します。10 個のコンポーネントが逆向きに進んでいました。型チェックも描画も axe も通るため、アラビア語を読む人にしか気づけません。',
      'すべての使用例に axe を実行し、さらにそれぞれを開いた状態でも実行します。メニュー、ダイアログ、コンボボックスのリストこそ ARIA が使われる場所で、閉じた状態の監査ではそのどれも確認できません。',
      'すべてのコンポーネントを読み、フォーカスリングがあるか確認します。欠けていてもコンパイルされ、描画され、プロジェクトの他のチェックもすべて通ってしまいます。',
      'コンポーネントごとに 1 ケースで、16 進数の色値を探し、もう 1 ケースで、塗りのロールに付いた `text-white` を探します。どちらもパレットが追従できる色ではありません。このキット自身の warning の上の白は、2.3:1 でした。',
      '6 つのエントリすべての、実行時エクスポートを名前で確認します。内部のどこからも呼ばれないエクスポートがなくても、キットは問題なくコンパイルされてしまいます。',
      'コンポーネントに使用例、説明、動作テストのいずれかがなければ失敗します。ドキュメントがパッケージに遅れることはありません。',
      '実際の tarball をパックし、3 つの別々のアプリにインストールして、それぞれのゲート全体を実行します。アプリと同じ方法でパッケージをインポートする、唯一のチェックです。',
    ],
    notMeasuredTitle: 'まだ計測していないこと。',
    notMeasured:
      '{strong} これらのテストは jsdom で動き、jsdom にはレイアウトがないため、コントラストとフォーカス順序は対象外です。どちらの axe ルールも、黙って通すのではなく無効にしてあり、パレットは組み合わせを測定して確認しています。実際のブラウザーが必要で、それができるまで、このページではその旨をお伝えします。',
  },
}
