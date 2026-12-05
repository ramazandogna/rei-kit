/** 문서 페이지별 제목, 한 줄 요약, 섹션 레이블. slug와 섹션 id는 영어와 같습니다. */
export default {
  install: {
    title: '설치',
    summary: '빈 폴더에서 첫 테마 화면까지.',
    sections: {
      'install-package': '패키지 설치',
      'runs-on': '실행 환경',
      start: '시작하기',
      requirements: '실행 환경',
      'step-create': '1. Vue 앱 만들기',
      'step-tailwind': '2. Tailwind CSS 4 추가',
      'step-kit': '3. rei-kit 추가',
      'step-styles': '4. 스타일 가져오기',
      'step-use': '5. 컴포넌트 사용',
      'step-screen': '6. 화면 만들기',
      'make-it-yours': '나만의 스타일로',
    },
  },
  conventions: {
    title: '규칙',
    summary: '컴포넌트 세 개만 익히면 나머지는 예측할 수 있습니다.',
    sections: {
      rules: '규칙 목록',
    },
  },
  theming: {
    title: '테마',
    summary: '머티리얼, 팔레트, 모드, 그리고 일부만 재정의하는 방법.',
    sections: {
      axes: '세 가지 축',
      'axes-materials': '머티리얼',
      'axes-palettes': '팔레트',
      'axes-live-h': '세 축 모두, 실시간',
      override: '컴포넌트 하나만 재정의',
    },
  },
  motion: {
    title: '모션',
    summary: '의도를 가지고 움직이는 요소와 동작 줄이기 설정의 효과.',
    sections: {
      motion: '구성 요소',
      'motion-ticker': 'NumberTicker',
      'motion-count': 'CountUp',
      'motion-rotate': 'TextRotate',
      'motion-type': 'TypeWriter',
      'motion-reveal': 'BaseReveal',
      'motion-marquee': 'BaseMarquee',
      'motion-shimmer': 'Shimmer',
      'motion-text-shimmer': 'TextShimmer',
      'motion-attention': '주목 효과',
      reduced: '동작 줄이기',
    },
  },
  accessibility: {
    title: '접근성',
    summary: 'WCAG AA 팔레트와 APG 키보드 패턴을 갖추고 테스트를 거쳤습니다.',
    sections: {
      what: '다루는 범위',
    },
  },
  performance: {
    title: '크기와 속도',
    summary: '더 많이 쓸수록 상대적으로 더 작아집니다.',
    sections: {
      evidence: '근거',
      'evidence-css': 'CSS의 구성',
      'evidence-a11y': '주장하지 않는 것',
    },
  },
  rtl: {
    title: '오른쪽에서 왼쪽',
    summary: '방향키를 포함해 모든 컴포넌트가 좌우 반전됩니다.',
    sections: {
      try: '직접 해 보기',
    },
  },
  check: {
    title: '설정 점검',
    summary: '컴포넌트가 스타일 없이 보이는 이유를 찾아 보세요.',
    sections: {
      run: '점검 실행',
    },
  },
} as Record<string, { title: string; summary: string; sections: Record<string, string> }>
