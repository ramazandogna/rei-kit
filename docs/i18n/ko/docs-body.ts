/**
 * 문서 페이지 본문의 문구(페이지 slug별)와 규칙 표.
 * `{name}`은 템플릿이 코드나 링크를 넣는 자리입니다(`T.vue` 참고).
 * `conventions.rules`는 `docs/conventions.ts`의 `CONVENTIONS` 순서를 따릅니다.
 * 규칙 안의 백틱 쌍은 코드를 뜻합니다.
 */
export default {
  common: {
    docsNav: '문서',
    onThisPage: '이 페이지의 내용',
    eyebrow: '문서',
    pagesNav: '문서 페이지',
    previous: '이전',
    next: '다음',
  },
  install: {
    installTitle: '패키지 설치',
    installIntro:
      '이미 Vue 3.5와 Tailwind CSS 4를 쓰고 있나요? 이 한 줄과 {styles}만 있으면 됩니다. 빈 폴더에서 시작한다면 아래 단계를 따라 하세요.',
    stylesLink: '스타일 가져오기 두 줄',
    runsOnTitle: '실행 환경',
    platform: (vue: string, tailwind: string): string[] => [
      `Vue ${vue} (Composition API)`,
      `Tailwind CSS ${tailwind} (Vite 플러그인)`,
      'TypeScript(타입 포함)와 JavaScript(동일한 API)',
      'SSR과 프리렌더링',
      'MIT 라이선스',
    ],
  },
  conventions: {
    rulesTitle: '규칙 목록',
    rulesIntro:
      '모든 컴포넌트는 같은 몇 가지 규칙을 따릅니다. 그래서 아직 써 보지 않은 컴포넌트의 API도 대부분 이미 아는 API와 같습니다.',
    rules: [
      {
        topic: '크기',
        rule: '`size` prop은 `sm`, `md`, `lg`를 받으며 기본값은 `md`입니다. 폼 컨트롤은 `md`까지만 있고, `BaseButton`에는 작은 동작용 `xs`가 더 있습니다.',
      },
      {
        topic: '값',
        rule: '값을 가지는 모든 컨트롤은 `v-model`로 값을 받습니다. 두 번째 값은 `v-model:expanded`나 `v-model:sort`처럼 이름 있는 모델을 씁니다.',
      },
      {
        topic: '열림',
        rule: '모든 오버레이는 `v-model`로 열리며, 모델이 `false`이거나 생략되면 닫힌 상태입니다. Escape 키와 스크림을 누르면 알아서 `false`로 돌아갑니다.',
      },
      {
        topic: '텍스트',
        rule: '키트는 문구를 내장하지 않습니다. 내장 텍스트는 모두 `Label`로 끝나는 prop(`closeLabel`, `emptyLabel`, `nextLabel`)으로 전달하며, 번역은 이미 끝난 상태여야 합니다. `label`은 접근 가능한 이름이고 `title`은 눈에 보이는 제목입니다.',
      },
      {
        topic: '상태 톤',
        rule: '상태를 알리는 컴포넌트는 `neutral`, `primary`, `info`, `success`, `warning`, `danger` 한 묶음에서 `tone`을 받으며, 컴포넌트마다 의미가 맞는 값만 허용합니다.',
      },
      {
        topic: '데이터 톤',
        rule: '차트와 데이터 마크는 대신 테마의 색상 역할인 `primary`, `accent`, `positive`, `warning`, `negative`, `ink` 중에서 고릅니다.',
      },
      {
        topic: '상태',
        rule: '`disabled`는 컨트롤을 끕니다. `loading`은 컨트롤 자신의 동작을 기다리는 상태이고, `busy`는 폼이나 스트림 전체가 기다리는 상태로 안쪽의 모든 컨트롤에 그 대기를 전달합니다.',
      },
      {
        topic: '스타일',
        rule: '색상, 모서리 반경, 그림자는 값이 아니라 역할입니다. `bg-primary`, `rounded-card`, `rounded-pill`처럼 씁니다. `@theme`에서 역할을 바꾸면 모든 컴포넌트가 따라갑니다.',
      },
      {
        topic: '외관 없는 동작',
        rule: '네이티브 요소를 감싼 컴포넌트는 `variant="unstyled"`를 받습니다. 동작, 포커스, ARIA는 그대로 두고 스타일만 걷어 냅니다.',
      },
    ],
  },
  motion: {
    reducedTitle: '동작 줄이기',
    reducedBody:
      '움직이는 모든 요소는 다음 미디어 쿼리를 확인합니다: {query}. 카운터는 최종 값을 바로 보여 주고, 마퀴는 멈추며, 회전 텍스트는 한 단어에 머물고, 효과는 정지한 프레임으로 그려집니다. 직접 허용하지 않는 한(허용 방법: {loop}) 어떤 애니메이션도 5초를 넘게 실행되지 않습니다.',
  },
  accessibility: {
    whatTitle: '다루는 범위',
    whatLead: 'WCAG AA 팔레트와 APG 키보드 패턴, 테스트 완료.',
    whatBody:
      '모든 팔레트 조합은 출시 전에 라이트와 다크 모드에서 측정합니다. 키보드 패턴은 WAI-ARIA Authoring Practices를 따릅니다. 이것은 키트일 뿐 여러분 제품에 대한 보증이 아닙니다. 접근성을 갖춘 부품으로 만든 앱도 접근하기 어려울 수 있으니, 키보드와 스크린 리더로 직접 테스트하세요.',
  },
  performance: {},
  rtl: {
    tryTitle: '직접 해 보기',
    switchLabel: '오른쪽에서 왼쪽',
    nameLabel: '이름',
    namePlaceholder: 'Aiko',
    nextButton: '다음',
    body: '컴포넌트는 논리적 속성을 사용하며, “다음”을 뜻하는 키는 키트의 헬퍼를 통해 좌우가 반전됩니다.',
  },
  check: {
    runTitle: '점검 실행',
    runBody:
      '컴포넌트가 스타일 없이 그려진다면 대개 import가 빠졌거나 {source} 줄이 빠진 것입니다. 여러분의 CSS와 키트의 토큰을 읽고 문제를 짚어 주는 함수는 {fn}입니다.',
  },
}
