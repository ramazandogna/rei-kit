/** 홈 페이지와 문서에 나오는 블록: 축, 룩, 모션, 재정의, 신규, 시작하기. */
export default {
  axes: {
    label: '세 가지 축',
    title: '컴포넌트를 건드리지 않고 외관을 바꾸세요.',
    lead: '축은 세 가지이며 각각 따로 전환됩니다. {palette}는 열한 가지 색상 역할을 다시 정의하고, {material}는 표면이 무엇으로 만들어졌는지를 다시 정의하며, {mode}는 라이트 또는 다크입니다. 속성 두 개와 클래스 하나로 10 × 4 × 2가지가 됩니다. 모션은 어느 축에서든 조정할 수 있는 토큰에 담겨 있습니다. 컴포넌트는 토큰을 읽기만 할 뿐 어느 것이 활성인지 묻지 않습니다.',
    leadPalette: '팔레트',
    leadMaterial: '머티리얼',
    leadMode: '모드',
    materials: '머티리얼',
    active: '사용 중',
    primary: '기본',
    secondary: '보조',
    accent: '강조',
    delete: '삭제',
    copy: {
      quiet: {
        tag: '미니멀리즘',
        body: '가는 테두리, 은은한 채움, 거의 느껴지지 않는 깊이. 기본값이자 눈에 띄지 않게 물러나는 머티리얼입니다.',
      },
      glass: {
        tag: '글래스모피즘',
        body: '테두리를 따라 빛나는 서리 낀 표면이 색이 비치는 페이지 위에 놓이는, 공간감 있는 룩입니다. 투명도를 줄여 달라고 요청한 사용자에게는 불투명한 표면으로 대체됩니다.',
      },
      brutal: {
        tag: '네오브루탈리즘',
        body: '2픽셀 잉크 테두리, 각진 오프셋 그림자, 사각 모서리. 버튼은 자기 그림자 속으로 눌려 들어갑니다.',
      },
      soft: {
        tag: '클레이모피즘',
        body: '둥글게 솟아오르고 위에서 빛이 비치며 약간의 탄성이 있습니다. 뉴모피즘이면서 실제 테두리를 유지하므로 깊이가 유일한 경계가 되지 않습니다.',
      },
    },
    palettes: '팔레트',
    palettesNote:
      '널리 알려진 오픈 팔레트 일곱 가지는 공식 값 그대로, 나머지 세 가지는 키트 자체 팔레트입니다. 채워진 모든 역할 위의 글자색은 측정으로 고르며, 두 모드의 모든 텍스트 조합이 WCAG AA를 충족합니다. 하나라도 기준에 못 미치는 팔레트는 출시하지 않습니다.',
    live: '세 축 모두, 실시간',
    onTime: '정시',
    overdue: '기한 초과',
    progress: '진행률',
    notifications: '알림',
    notificationsHint: '스위치가 곧 적용입니다',
  },
  looks: {
    eyebrow: '세 가지 축',
    title: '머티리얼 4 × 팔레트 10 × 라이트와 다크.',
    lead: '마크업은 그대로입니다. 타일을 골라 미리 보고, Enter를 눌러 확정하세요.',
    matrixLabel: '룩 매트릭스',
    groupLabel: '머티리얼과 팔레트',
  },
  motion: {
    label: '모션',
    title: '의도를 가지고 움직입니다.',
    lead: '{code} — 카운터, 바뀌는 단어, 나타나는 콘텐츠, 그리고 페이지에서 시선을 끌어야 할 부분을 위한 몇 가지 효과입니다. 모두 서버에서는 완성된 상태로 렌더링되고, 시스템에서 동작 줄이기를 요청한 사용자에게도 마찬가지입니다. 스크린 리더에는 최종 값만 읽히고, 마우스를 올리면 멈춥니다. 전부 합쳐도 2 KB 미만입니다.',
    parts: {
      'motion-ticker': {
        title: 'NumberTicker — 굴러가는 카운터',
        pitch:
          '지폐 계수기처럼 숫자 한 자리 한 자리가 따로 넘어갑니다. 잔액, 점수, 보는 중에 바뀌는 모든 값에 알맞습니다.',
      },
      'motion-count': {
        title: 'CountUp — 세어 올라가는 수치',
        pitch:
          '도중의 모든 값을 거치며, 화면에 보일 때까지 기다립니다. 소수점을 포함해 랜딩 페이지의 숫자에 알맞습니다.',
      },
      'motion-rotate': {
        title: 'TextRotate — 계속 바뀌는 단어 하나',
        pitch:
          '문장 한가운데에서 단어를 바꿉니다. 마우스를 올리면 멈추고, 동작 줄이기를 요청한 사용자에게는 전혀 움직이지 않습니다.',
      },
      'motion-text-shimmer': {
        title: 'TextShimmer — 색은 움직이고, 글자는 가만히',
        pitch:
          '팔레트의 primary와 accent로 이루어진 띠가 워드마크를 가로질러 왕복합니다. 글자는 움직이지 않아 어느 프레임에서든 읽히고, 마우스를 올리거나 동작 줄이기를 요청한 사용자에게는 멈춰 있습니다.',
      },
      'motion-type': {
        title: 'TypeWriter — 스스로 타이핑하는 한 줄',
        pitch:
          '타이핑하고, 머물고, 지우고, 다음 줄로 넘어갑니다. 스크린 리더는 단어가 잘리지 않은 한 줄 전체를 듣습니다.',
      },
      'motion-reveal': {
        title: 'BaseReveal — 다가오는 콘텐츠',
        pitch:
          '스크롤로 들어오면서 서서히 나타나거나 떠오릅니다. 항목마다 지연 시간을 늘려 주면 순차 효과가 됩니다. JavaScript가 실행되지 않은 환경에서는 숨겨지지 않습니다.',
      },
      'motion-marquee': {
        title: 'BaseMarquee — 끝없이 이어지는 줄',
        pitch:
          '로고, 후기, 티커에 알맞습니다. 아무것도 측정하지 않고도 끊김 없이 이어지고, 마우스를 올리면 멈추며, 동작 줄이기를 요청한 사용자에게는 일반 스크롤 줄이 됩니다.',
      },
      'motion-shimmer': {
        title: 'text-shimmer — 빛을 받는 헤드라인',
        pitch:
          '제목에 클래스 하나만 붙입니다. 팔레트 고유의 색으로 빛 띠가 지나가며, 변수 두 개로 여러분의 브랜드가 됩니다.',
      },
      'motion-attention': {
        title: '주목 효과 — float, pulse, glow, wiggle, pop',
        pitch:
          '화면에서 눈에 띄어야 할 단 하나를 위한 작은 반복 효과 다섯 가지입니다. 한 번에 하나만 쓰세요. 모든 것이 움직이는 페이지에서는 아무것도 돋보이지 않습니다.',
      },
    },
    balance: '잔액',
    earn: '적립',
    spend: '사용',
    downloads: '다운로드',
    uptime: '가동률',
    buildIt: '만들어 보기',
    typeLines: ['한 번만 쓰세요.', '외관을 바꾸세요.', '배포하세요.'],
    scrollsIn: '하나씩 차례로 들어옵니다.',
    replay: '다시 재생',
    shipFriday: '금요일에 배포',
    everyLook: '모든 룩.',
    shimmerNote: '이 페이지의 헤드라인과 이 섹션의 제목에 쓰였습니다.',
    wordmarkNote: '이 사이트 푸터의 워드마크입니다.',
    live: '라이브',
    useStatus: '켜져 있는 상태',
    notifications: '알림',
    useBell: '기다리는 것이 있을 때, 벨을 눌러 보세요',
    new: '신규',
    useArrived: '방금 도착했을 때',
    upgrade: '업그레이드',
    useAction: '가장 중요한 단 하나의 동작',
    useRest: '정지 상태의 일러스트',
  },
  override: {
    label: '컴포넌트 하나',
    title: '나머지는 그대로 두고 한 부분만 바꾸세요.',
    lead: '팔레트나 머티리얼은 페이지 전체를 바꿉니다. 컴포넌트 하나만 바꾸려면 그 요소에 토큰을 지정하세요. 클래스 재정의가 아닙니다. 클래스는 키트 자체의 클래스에 절반쯤 지고, 그것도 조용히 집니다. 우선순위가 같은 두 유틸리티 중 무엇이 이길지는 Tailwind가 정하기 때문입니다. 요소에 지정한 토큰은 상속되므로 다툴 일이 없습니다.',
    default: '기본',
    button: '버튼',
    ignored: '{code} — 무시됨',
    note: '네 번째 카드는 대부분이 가장 먼저 시도하는 방법이며, 말뿐이 아니도록 페이지에 직접 넣었습니다. 모서리는 여전히 16px입니다. 망가진 것도 없고 경고도 없습니다. 규칙은 있지만 키트 자체의 규칙이 스타일시트에서 더 나중에 오기 때문입니다.',
  },
  new: {
    eyebrow: '이번 릴리스의 새 기능',
    title: '테마에 맞춰 옷을 갈아입는 효과.',
    revenue: '매출',
    chartLabel: '월별 매출',
    months: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    spotlightTitle: '따라다니는 빛',
    spotlightText: 'SpotlightCard와, 한 번 스스로 그려지는 차트.',
    view: '보기 →',
    readDocs: '문서 읽기 →',
    dock: {
      label: '앱',
      home: '홈',
      search: '검색',
      mail: '메일',
      calendar: '캘린더',
      settings: '설정',
    },
    chat: {
      label: '대화',
      you: '나',
      question: '배포할까요?',
      answer: '네. 머티리얼 네 가지, 속성 하나면 됩니다.',
      message: '메시지',
      placeholder: '무엇이든 물어보세요…',
      title: '채팅 키트',
    },
    beam: {
      end: '내 앱',
      description: 'tokens.css가 머티리얼과 팔레트를 거쳐 내 앱까지 전달됩니다.',
    },
    copy: {
      copy: '설치 명령어 복사',
      copied: '복사됨',
      error: '복사하지 못했습니다',
    },
  },
  gettingStarted: {
    label: '시작하기',
    title: '빈 폴더에서 첫 화면까지.',
    lead: 'rei-kit는 먼저 설치해야 할 두 가지, 즉 Vue 앱과 Tailwind CSS 위에서 동작합니다. 여섯 단계, 약 3분이면 됩니다. 모든 명령어는 선택한 패키지 매니저를 따르고, 모든 예제는 TypeScript와 JavaScript 사이를 오갈 수 있습니다. 키트가 자체 타입을 제공하므로 TypeScript에서는 자동 완성과 검사를 받고, JavaScript에서도 똑같이 동작합니다.',
    runsOn: '실행 환경',
    onlyIfUsed: '사용하는 경우에만',
    ssr: '서버 렌더링과 프리렌더링에서도 동작합니다. import 시점에 브라우저에 접근하는 코드는 없습니다.',
    requirements: {
      vue: 'Composition API와 <script setup>',
      tailwind: 'Vite 플러그인을 통해',
      vite: 'Tailwind 4가 지원하는 다른 번들러도 가능',
      icons: '일부 컴포넌트 안의 아이콘',
      browsers: '브라우저',
      browsersNote: 'Tailwind 4의 지원 대상',
    },
    optional: {
      router: '이동하는 컴포넌트: TabBar, NavLinks, BaseBreadcrumb',
      i18n: '선택 사항인 i18n 런타임에만 필요',
      supabase: 'rei-kit/supabase에만 필요',
    },
    create: {
      title: 'Vue 앱 만들기',
      text: '이미 앱이 있다면 건너뛰세요. 템플릿은 아래에서 고른 TS/JS에 따라 달라집니다: {template}.',
    },
    tailwind: {
      title: 'Tailwind CSS 4 추가',
      text: '키트의 스타일은 Tailwind 유틸리티이므로, Tailwind가 이를 여러분의 CSS로 빌드합니다.',
    },
    kit: {
      title: 'rei-kit 추가',
      text: '몇몇 컴포넌트가 그리는 아이콘 세트도 함께 설치합니다. 그 외의 런타임 의존성은 없습니다.',
    },
    styles: {
      title: '스타일 가져오기',
      text: '스타일시트의 내용을 이 두 줄로 바꾸세요. 모든 컴포넌트의 스타일, 네 가지 머티리얼, 팔레트 10종, 모션 유틸리티가 들어오고, Tailwind에 컴포넌트의 위치를 알려 줍니다.',
    },
    use: {
      title: '컴포넌트 사용',
      text: '필요한 것을 {pkg}에서 가져오세요. 가져오지 않은 것은 번들에 들어가지 않습니다. 아래의 모든 컴포넌트에 이와 같은 예제가 있습니다.',
    },
    screen: {
      title: '컴포넌트가 아니라 화면 만들기',
      text: '폼을 만들어 봅니다. 가장 흔한 화면이고, 이 키트가 가장 많은 수고를 덜어 주는 화면이기 때문입니다. 번거로운 부분은 입력창이 아닙니다. 생성된 id, 그것을 가리키는 레이블, 힌트와 오류가 함께 쓰는 {attr}, 그리고 제출이 거부되었을 때 포커스를 받아 아무 일도 없는 것처럼 보이는 버튼에 사용자를 남겨 두지 않는 요약이 번거롭습니다. 이 모든 것이 이미 연결되어 있습니다. 비워 둔 채 제출해 보세요.',
    },
    makeTitle: '컴포넌트를 건드리지 않고 나만의 스타일로.',
    makeLead:
      '결정은 두 가지이며 각각 CSS 한 줄 또는 속성 하나입니다. 색상, 그리고 표면의 재질입니다. 여기서 직접 해 보세요. 이 페이지가 따라옵니다.',
    colour: {
      kicker: '색상',
      title: '팔레트를 고르거나 브랜드를 가져오세요',
      text: '팔레트 10종은 각각 라이트와 다크에서 WCAG AA를 측정했습니다. 직접 색상을 지정할 수도 있으며, 채워진 각 색상 위의 글자색은 자동으로 골라집니다.',
      waysPalette: '팔레트',
      waysBrand: '내 브랜드',
    },
    material: {
      kicker: '머티리얼',
      title: '한 번에 정하거나, 사용자에게 맡기세요',
      text: '모든 표면이 무엇으로 만들어졌는지를 정합니다. Hibi와 Kakei는 이 선택을 설정에 넣었고, 코드 한 줄이면 됩니다.',
      waysOnce: '한 번에 정하기',
      waysUsers: '사용자가 고르게 하기',
    },
  },
}
