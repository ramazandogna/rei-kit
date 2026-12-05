import { SIZE, kb } from '../../sizes.ts'

/**
 * 홈 페이지에서 두 번 쓰이는 문구: 앱 안에서, 그리고 하이드레이션 전에 크롤러가 읽는
 * 정적 HTML(`scripts/prerender-docs.mjs`, FAQ를 FAQPage JSON-LD로도 변환)에서 쓰입니다.
 * 모든 주장은 README, 테스트, bench/results.json으로 뒷받침됩니다.
 */
export default {
  h1: 'Tailwind CSS 4를 위한 접근성 Vue 3 컴포넌트 라이브러리',
  faqTitle: '자주 묻는 질문',
  faq: [
    {
      q: 'rei-kit란 무엇인가요?',
      a: 'rei-kit는 Tailwind CSS 4를 위한 오픈 소스 Vue 3 컴포넌트 라이브러리이자 디자인 시스템입니다. 모든 컴포넌트가 색상이 아닌 역할로 테마를 적용하므로, 네 가지 머티리얼(콰이어트, 글래스모피즘, 네오브루탈리즘, 소프트)과 팔레트 10종, 라이트·다크 모드가 모두 같은 마크업에서 동작합니다.',
    },
    {
      q: 'Tailwind CSS 4를 지원하나요?',
      a: '네, 지원 대상은 Tailwind CSS 4뿐입니다. tailwindcss를 가져온 다음 키트의 tokens.css, materials.css, palettes.css를 가져오면 됩니다. 토큰은 일반 CSS 사용자 지정 속성이라 확장할 Tailwind 설정이 없습니다. Tailwind 3과 Vue 2는 지원하지 않습니다.',
    },
    {
      q: 'Nuxt와 서버 사이드 렌더링에서도 동작하나요?',
      a: '네. Nuxt에서도 평범한 Vue 의존성이므로 평소처럼 rei-kit에서 컴포넌트를 가져오면 됩니다. 모든 컴포넌트가 SSR에 안전하며, 테스트가 각 컴포넌트를 서버에서 렌더링해 확인합니다. Nuxt 모듈은 없고, 필요하지도 않습니다.',
    },
    {
      q: '컴포넌트의 접근성은 어느 정도인가요?',
      a: '컴포넌트는 키보드 사용, 포커스, 레이블 지정에서 WAI-ARIA 패턴을 따르며, 모든 팔레트는 라이트와 다크 모드 모두에서 WCAG AA 대비를 검증합니다. 오버레이는 포커스를 가두었다가 되돌려 주고, 모션은 prefers-reduced-motion에서 꺼집니다.',
    },
    {
      q: '테마는 어떻게 바꾸나요?',
      a: '루트 요소에 속성 하나만 지정하면 됩니다. data-material은 머티리얼을, data-palette는 팔레트를, dark 클래스는 모드를 정합니다. 컴포넌트는 바꿀 필요 없이 모든 표면이 따라옵니다.',
    },
    {
      q: '크기는 얼마나 되고, 트리 셰이킹이 되나요?',
      a: `각 컴포넌트는 런타임 의존성이 없는 독립적인 트리 셰이킹 가능 모듈입니다. Vue를 제외하고 최소화와 gzip을 거쳐 측정하면, 버튼은 JavaScript ${kb(SIZE.button)}, 버튼·입력창·모달을 함께 쓰면 ${kb(SIZE.trio)}, 모든 컴포넌트를 합치면 ${kb(SIZE.all)}입니다. 공통 핵심 CSS는 ${kb(SIZE.css)}이며, 무엇을 가져오든 한 번만 부담하면 됩니다.`,
    },
    {
      q: 'rei-kit는 AI와 잘 맞나요?',
      a: '네. 모든 컴포넌트 페이지에는 바로 붙여 넣을 수 있는 프롬프트가 담긴 AI 프롬프트 탭이 있고, 사이트는 모든 컴포넌트와 사용법을 나열한 llms.txt와 llms-full.txt를 제공합니다. 완전히 타입이 지정된 prop 덕분에 Copilot, Cursor, Claude 같은 AI 코딩 도구가 정확한 계약을 알 수 있어, 작성하는 코드가 실제 API와 일치합니다.',
    },
    {
      q: '라이선스는 무엇인가요?',
      a: 'MIT입니다. 개인과 상업 용도 모두 무료로 쓸 수 있고, 소스는 GitHub에 있습니다.',
    },
    {
      q: 'shadcn-vue, Nuxt UI, PrimeVue, Vuetify와는 무엇이 다른가요?',
      a: 'rei-kit는 코드를 복사해 넣는 방식이 아니라 업데이트하는 npm 패키지이며, 런타임에 머티리얼과 팔레트를 바꾸는 역할 기반 토큰 시스템 하나를 제공합니다. PrimeVue와 Vuetify는 더 크고 오래되었으며 컴포넌트와 엔터프라이즈 기능이 더 많습니다. shadcn-vue는 소스를 직접 소유하게 해 주고, Nuxt UI는 Nuxt를 중심으로 만들어졌습니다. Tailwind 4, 런타임 테마, 의존성 없는 작은 크기를 원한다면 rei-kit를 고르세요.',
    },
  ],
  hero: {
    changeOne: '속성 하나만 바꾸면,',
    everySurface: '모든 표면이 따라옵니다.',
    sub: (count: number, button: string) =>
      `Tailwind CSS 4를 위한 접근성 Vue 3 컴포넌트 ${count}개. 같은 마크업에서 네 가지 머티리얼, WCAG 검증을 마친 팔레트 10종, 다크 모드를 쓸 수 있습니다. 버튼 하나는 ${button}입니다.`,
    copyInstall: '설치 명령어 복사',
    copied: '복사됨',
    copyError: '복사하지 못했습니다',
    browse: '컴포넌트 둘러보기 →',
    searchHint: '⌘K로 검색',
    stageCaption: '같은 카드를 콰이어트, 글래스, 브루탈, 소프트 네 가지 머티리얼로 보여 줍니다.',
    tourPause: '둘러보기 일시 정지',
    tourPlay: '둘러보기 재생',
    pause: '일시 정지',
    play: '재생',
    palette: '팔레트',
  },
  card: {
    name: 'Aiko Tanaka',
    greeting: '좋은 저녁이에요, Aiko',
    streak: '연속 학습 21일째',
    days21: '21일',
    saved: '이번 달 절약',
    days: '일수',
    words: '단어',
    recall: '기억률',
    level: 'JLPT N4',
    progress: 'JLPT 진행률',
    reminder: '매일 알림',
    save: '진행 상황 저장',
    undo: '실행 취소',
  },
  nav: {
    why: 'rei-kit를 쓰는 이유',
    looks: '머티리얼과 팔레트',
    effects: '효과',
    install: '설치',
    step1: '1. 설치',
    step2: '2. 스타일 가져오기',
    step3: '3. 컴포넌트 사용',
    ai: 'AI 친화적',
    faq: 'FAQ',
  },
  install: {
    eyebrow: '설치',
    title: '세 단계로 rei-kit를 설치하세요.',
    step1: '패키지 추가',
    step2: '스타일 가져오기',
    step3: '컴포넌트 사용',
    guide: '전체 설치 가이드 읽기 →',
  },
  features: {
    title: '면도날처럼 날카롭게.',
    titleEnd: ' 깃털처럼 가볍게.',
    lead: (count: number, button: string, trio: string, all: string, css: string) =>
      `컴포넌트 ${count}개. BaseButton 하나의 JavaScript는 ${button}, 버튼·입력창·모달을 함께 쓰면 ${trio}, 모든 컴포넌트를 합치면 ${all}입니다(최소화, gzip, Vue 제외). 핵심 CSS는 ${css}이며 한 번만 부담하면 됩니다.`,
    weightsLabel: '측정한 JavaScript 비용(최소화, gzip)',
    weightButton: 'BaseButton',
    weightTrio: '버튼 + 입력창 + 모달',
    weightElement: 'Element Plus의 같은 세 가지',
    weightPrime: 'PrimeVue의 같은 세 가지',
    blocks: [
      {
        title: '첫 프롬프트부터 AI 준비 완료',
        body: '모든 컴포넌트 페이지에는 어시스턴트에 바로 붙여 넣을 수 있는 AI 프롬프트 탭이 있고, 사이트는 llms.txt와 llms-full.txt를 제공합니다. 타입이 지정된 prop은 Copilot, Cursor, Claude에 정확한 계약을 알려 주므로, 생성된 코드가 추측이 아니라 제대로 컴파일됩니다.',
      },
      {
        title: 'TypeScript와 JavaScript, 모두 일급 지원',
        body: '모든 예제를 TypeScript와 JavaScript로 보여 줍니다. prop, emit, 슬롯은 any 없이 완전히 타입이 지정되어 있어 자동 완성과 타입 검사가 바로 동작합니다.',
      },
      {
        title: '기본으로 갖춘 접근성',
        body: '컴포넌트는 키보드, 포커스, 레이블 지정에서 WAI-ARIA 패턴을 따르고, 오버레이는 포커스를 가두었다가 되돌려 줍니다. 모든 팔레트는 라이트와 다크 모두에서 WCAG AA 대비를 검증하며, 모션은 prefers-reduced-motion을 존중합니다.',
      },
      {
        title: '속성 하나로 외관 전환',
        body: '루트에 data-material과 data-palette를 지정하면 모든 표면이 따라옵니다. 콰이어트, 글래스모피즘, 네오브루탈리즘, 소프트를 팔레트 10종, 라이트·다크와 조합할 수 있습니다. 컴포넌트를 바꾸거나 Tailwind 설정을 확장할 필요가 없습니다.',
      },
    ],
    lightTitle: '가볍다는 것을 측정했습니다',
    lightBody: (element: string, prime: string, trio: string) =>
      `저희 벤치에서 같은 컴포넌트 세 개는 Element Plus에서 ${element}, PrimeVue에서 ${prime}인 반면 rei-kit에서는 ${trio}입니다.`,
  },
  ai: {
    badge: 'AI / LLM',
    title: '100% AI/LLM 친화적인 모던 UI 키트',
    pitch:
      '모든 컴포넌트에는 사람이든 모델이든 다음 독자를 위해 쓴 JSDoc이 있어, 생성된 코드가 추측 대신 실제 prop을 사용합니다.',
    hoverTitle: '에디터에서 BaseCombobox에 마우스를 올려 보세요',
    hoverLabel: 'BaseCombobox에 마우스를 올리면 나타나는 JSDoc',
    points: [
      '모든 예제는 실제 파일이며, 컴포넌트의 prop에 맞춰 타입 검사를 거친 뒤 에디터가 마우스를 올릴 때 보여 주는 JSDoc으로 복사됩니다.',
      '모든 컴포넌트 페이지에는 AI 프롬프트 탭이 있습니다. 목표를 정하면 프롬프트가 만들어지고, 그대로 어시스턴트에 붙여 넣을 수 있습니다.',
      '사이트는 모든 컴포넌트의 지도와 한 줄 요약인 llms.txt와 llms-full.txt를 제공합니다.',
    ],
    goalLabel: '무엇을 만들고 있나요?',
    promptLabel: '프롬프트',
    copyPrompt: '프롬프트 복사',
    copied: '복사됨',
    openInClaude: 'Claude에서 열기',
    newTab: ' (새 탭에서 열림)',
    note: '브라우저 안에서 만들어집니다. 클릭하기 전에는 어디로도 전송되지 않습니다.',
  },
  evidence: {
    label: '근거',
    title: '더 많이 쓸수록 상대적으로 더 작아집니다.',
    lead: '데모에서는 어떤 키트든 작습니다. 이 키트는 고정된 스타일시트 하나와 컴포넌트별 JavaScript로 이루어져 있어 열 번째 컴포넌트는 거의 비용이 들지 않습니다. 스타일을 JavaScript 안에 넣어 배포하는 키트와는 정반대의 구조입니다. 실제 화면에서는 어떻게 보이는지 확인해 보세요. 컴포넌트 열 개를 각 키트의 공식 문서가 안내하는 방식 그대로 번들링했습니다.',
    chartLabel: '키트별 컴포넌트 열 개 기준 전체 번들 크기',
    smaller:
      '컴포넌트 세 개에서는 4분의 1 작고, {strong}. 컴포넌트 일곱 개를 더 쓰면 이 키트는 약 5 KB만 늘지만 다른 키트는 60~125 KB가 늘어납니다. 여기서는 JavaScript만 늘어나기 때문입니다.',
    smallerStrong: (times: string) => `열 개에서는 ${times}배 작습니다`,
    drawn:
      '키트 자체 {chart} 컴포넌트로 그렸고, 데이터는 {file} 쪽이 쓰는 파일에서 가져왔습니다. 아래에는 표가 있고 눈금은 0에서 시작하며, 수치가 배포된 버전의 것과 다르면 테스트가 실패합니다.',
    numbersTitle: '두 경우의 수치',
    colKit: '키트',
    colJs: 'JavaScript',
    colCss: 'CSS',
    colTotal: '합계',
    caption: (suite: string) => `키트별 번들 크기 — ${suite}`,
    caveat:
      '컴포넌트 세 개는 고정 스타일시트에 {least} 경우인데도 이 키트가 앞섭니다. 열 개를 넘어서는 측정은 하지 않았고, 이 수치는 앱에서 쓴 것이 아니라 컴포넌트 열 개를 가져온 결과입니다. 열 개 행에서는 단순한 {baseTable} 쪽이 아니라 {dataTable} 쪽을 썼는데, 다른 키트는 데이터 그리드를 함께 제공하므로 비교 가능한 쪽이 더 무거운 쪽이기 때문입니다. 직접 실행해 보세요: {command}. 측정일 {date}.',
    least: '가장 불리한',
    cssTitle: (size: string) => `고정 ${size}의 구성`,
    cssBody:
      '거의 전부가 파일 하나입니다. 모든 컴포넌트의 스타일을 통째로 담았습니다. 컴포넌트 세 개를 쓰는 앱이 짊어지는 양이자, 아흔 개를 쓰는 앱이 다시는 더 부담하지 않는 양입니다.',
    donutLabel: 'mobile.css 프리셋의 구성',
    stylesheet: {
      components: '컴포넌트 스타일',
      tokens: '토큰과 유틸리티',
      palettes: '팔레트 10종, 양쪽 모드',
      motion: '모션',
      materials: '머티리얼 4종',
    },
    a11yTitle: '접근성을 갖췄다고 주장하지 않습니다',
    a11yLead:
      '대신 실패하면 빨갛게 변하는 검사가 있고, 각 검사는 지키려는 대상을 일부러 망가뜨려 검증했습니다. 1,333개 중 세 가지로 어떤 종류인지 보여 드립니다.',
    headline: [
      {
        what: '아랍어에서 ArrowLeft는 앞으로 이동해야 합니다',
        why: '컴포넌트 열 개가 자기 안에서 거꾸로 움직이고 있었지만, 타입 검사, 렌더링, axe를 모두 통과했습니다',
      },
      {
        what: '모든 예제를 닫힌 상태만이 아니라 열린 상태에서도 감사',
        why: '메뉴, 대화상자, 콤보박스 목록이 바로 ARIA가 있는 곳입니다',
      },
      {
        what: '실제 tarball을 앱 세 개에 설치',
        why: '릴리스 전에 각 앱의 자체 테스트 스위트를 모두 실행합니다',
      },
    ],
    restTitle: '나머지, 그리고 아직 측정하지 못한 것',
    guards: [
      '파일마다 케이스 하나씩, 모든 스타일시트에서 한쪽을 고르는 속성(`padding-inline-start`가 맞는 자리의 `padding-left`)과 오른쪽에서 왼쪽 대응이 없는 한쪽 방향 그라데이션을 읽습니다. 첫 실행에서 61개를 찾았습니다.',
      '컨트롤마다 케이스 하나씩, 오른쪽에서 왼쪽 문서에서 ArrowLeft를 눌러 앞으로 갔는지 확인합니다. 컴포넌트 열 개가 자기 안에서 거꾸로 움직이고 있었습니다. 타입 검사도, 렌더링도, axe도 통과하므로 아랍어를 읽는 사람만 알아챌 수 있습니다.',
      '모든 사용 예제에 axe를 돌리고, 각각을 연 상태에서 다시 돌립니다. 메뉴, 대화상자, 콤보박스 목록이 바로 ARIA가 있는 곳인데, 닫힌 상태의 감사는 이들에 대해 아무것도 말해 주지 않습니다.',
      '모든 컴포넌트에서 포커스 링을 확인합니다. 빠져 있어도 컴파일되고 렌더링되며 프로젝트의 다른 모든 검사를 통과합니다.',
      '컴포넌트마다 16진수 색상 값이 있는지, 채워진 역할 위에 `text-white`가 있는지 각각 검사합니다. 둘 다 팔레트가 따라갈 수 있는 색이 아니며, 이 키트의 warning 위 흰색은 대비가 2.3:1입니다.',
      '여섯 개 진입점 모두의 런타임 export를 이름으로 확인합니다. 키트 안에서 아무도 호출하지 않는 export가 없어도 컴파일은 잘 됩니다.',
      '컴포넌트에 사용 예제, 설명, 동작 테스트 중 하나라도 없으면 실패합니다. 문서가 패키지보다 뒤처질 수 없습니다.',
      '실제 tarball을 묶어 서로 다른 앱 세 개에 설치하고 각 앱의 전체 게이트를 실행합니다. 앱이 가져오는 방식 그대로 패키지를 가져오는 유일한 검사입니다.',
    ],
    notMeasuredTitle: '아직 측정하지 못한 것.',
    notMeasured:
      '{strong} 이 검사들은 레이아웃이 없는 jsdom에서 실행되므로 대비와 포커스 순서는 손이 닿지 않습니다. 두 항목의 axe 규칙은 조용히 통과하는 대신 꺼 두었고, 팔레트는 조합을 직접 측정해 검증합니다. 이는 실제 브라우저가 필요한 일이며, 그것이 생기기 전까지 이 페이지는 그렇다고 밝힙니다.',
  },
}
