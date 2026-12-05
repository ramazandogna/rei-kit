import { SIZE, kb } from '../../sizes.ts'

/**
 * 검색 결과와 링크 미리보기에 표시되는 내용: 경로별 제목과 설명, 이동 경로 이름,
 * 홈 페이지의 크롤러 전용 요약.
 */
export default {
  home: {
    title: 'rei-kit — Vue 3 컴포넌트 라이브러리, Tailwind CSS 4 UI 키트',
    description: `AI 친화적인 모던 Vue UI 키트: Tailwind CSS 4용 접근성 Vue 3 컴포넌트 123개. 모든 prop에 JSDoc, llms.txt, TypeScript 우선, 버튼 하나 ${kb(SIZE.button)}. 글라스·브루탈·소프트·콰이어트 머티리얼, WCAG 팔레트 10종, 다크 모드.`,
  },
  components: {
    title: 'Vue 3 컴포넌트 123개 전체 보기 — rei-kit',
    description:
      '폼, 오버레이, 내비게이션, 데이터 테이블과 차트, 모션, 앱 셸까지 rei-kit의 모든 컴포넌트를 카테고리별로 살펴보세요. 모두 접근성을 갖추고 타입이 지정되어 있으며, Tailwind CSS 4에서 역할 기반으로 테마가 적용됩니다.',
    crumb: '컴포넌트',
  },
  themes: {
    title: '테마: 머티리얼과 팔레트 — rei-kit',
    description:
      '콰이어트, 글라스, 브루탈, 소프트 네 가지 머티리얼과 라이트·다크 모두 WCAG AA를 충족하는 팔레트 10종. 실시간으로 미리 보고, 속성 하나로 Vue 컴포넌트 라이브러리 전체를 바꿔 보세요.',
    crumb: '테마',
  },
  docs: {
    crumb: '문서',
    title: (page: string) => `${page} — rei-kit 문서`,
    description: (summary: string) =>
      `${summary} 접근성을 갖춘 Vue 3 및 Tailwind CSS 4 컴포넌트 라이브러리 rei-kit의 문서입니다.`,
  },
  notFound: {
    title: '페이지를 찾을 수 없습니다 — rei-kit',
    description: '존재하지 않는 페이지입니다. 대신 rei-kit Vue 3 컴포넌트를 둘러보세요.',
  },
  /** The home page's static summary, for crawlers that run no JavaScript. Plain text; links are added around it. */
  crawl: {
    whyTitle: 'rei-kit를 쓰는 이유',
    why: (count: number) =>
      `색상이 아닌 역할로 테마를 적용하는 Tailwind CSS 4용 Vue 3 UI 키트입니다. 타입이 지정된 ${count}개의 컴포넌트 한 벌과 서로 독립된 세 축으로 구성됩니다. 런타임 의존성이 없고 업데이트할 수 있는 npm 패키지이며, Nuxt와 Vite에서 SSR에 안전합니다.`,
    materialsTitle: '네 가지 머티리얼: 콰이어트, 글래스모피즘, 네오브루탈리즘, 소프트',
    materials:
      '루트에 data-material을 지정하면 모든 표면이 함께 바뀝니다. 평평한 콰이어트 카드, 서리 낀 듯한 글래스모피즘, 각진 네오브루탈리즘, 부드러운 그림자의 소프트 중에서 고를 수 있으며, 컴포넌트 prop은 바꿀 필요가 없습니다.',
    materialsLink: '머티리얼 미리 보기',
    palettesTitle: '라이트와 다크 모두 WCAG 검증을 마친 팔레트 10종',
    palettes:
      'data-palette로 팔레트 10종 중 하나를 고릅니다. 각 팔레트는 라이트와 다크 모드 모두에서 WCAG AA 대비를 검증했습니다.',
    palettesLink: '테마 문서',
    a11yTitle: '기본으로 접근성을 갖춘 Vue 컴포넌트',
    a11y: '키보드 지원, 포커스 관리, ARIA 레이블이 WAI-ARIA 패턴을 따르며, 모션은 prefers-reduced-motion을 존중합니다.',
    a11yLink: '접근성 문서',
    installTitle: '세 단계로 rei-kit 설치',
    install:
      'pnpm add rei-kit를 실행하고, tailwindcss와 키트의 tokens.css, materials.css, palettes.css를 가져온 뒤 컴포넌트를 사용하세요.',
  },
}
