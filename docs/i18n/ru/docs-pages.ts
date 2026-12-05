/** Заголовок, краткое описание и подписи разделов каждой страницы документации, по slug и id раздела. */
export default {
  install: {
    title: 'Установка',
    summary: 'От пустой папки до первого экрана с темой.',
    sections: {
      'install-package': 'Установка пакета',
      'runs-on': 'На чём работает',
      start: 'Начало работы',
      requirements: 'Требования',
      'step-create': '1. Создайте приложение Vue',
      'step-tailwind': '2. Добавьте Tailwind CSS 4',
      'step-kit': '3. Добавьте rei-kit',
      'step-styles': '4. Подключите стили',
      'step-use': '5. Используйте компонент',
      'step-screen': '6. Соберите экран',
      'make-it-yours': 'Сделайте под себя',
    },
  },
  conventions: {
    title: 'Соглашения',
    summary: 'Изучите три компонента — остальные предскажете сами.',
    sections: {
      rules: 'Правила',
    },
  },
  theming: {
    title: 'Темы',
    summary: 'Материалы, палитры и режим, а также как переопределить одну часть.',
    sections: {
      axes: 'Три оси',
      'axes-materials': 'Материалы',
      'axes-palettes': 'Палитры',
      'axes-live-h': 'Все три, вживую',
      override: 'Переопределение одного компонента',
    },
  },
  motion: {
    title: 'Анимация',
    summary: 'Движение по делу и что делает режим уменьшенной анимации.',
    sections: {
      motion: 'Компоненты',
      'motion-ticker': 'NumberTicker',
      'motion-count': 'CountUp',
      'motion-rotate': 'TextRotate',
      'motion-type': 'TypeWriter',
      'motion-reveal': 'BaseReveal',
      'motion-marquee': 'BaseMarquee',
      'motion-shimmer': 'Shimmer',
      'motion-text-shimmer': 'TextShimmer',
      'motion-attention': 'Эффекты внимания',
      reduced: 'Уменьшенная анимация',
    },
  },
  accessibility: {
    title: 'Доступность',
    summary: 'Палитры WCAG AA, клавиатурные паттерны APG, всё проверено тестами.',
    sections: {
      what: 'Что охвачено',
    },
  },
  performance: {
    title: 'Размер и скорость',
    summary: 'Чем больше используете, тем меньше она весит.',
    sections: {
      evidence: 'Доказательства',
      'evidence-css': 'Куда уходит CSS',
      'evidence-a11y': 'О чём она не заявляет',
    },
  },
  rtl: {
    title: 'Справа налево',
    summary: 'Каждый компонент зеркалируется, включая клавиши-стрелки.',
    sections: {
      try: 'Попробуйте',
    },
  },
  check: {
    title: 'Проверка настройки',
    summary: 'Узнайте, почему компонент отображается без стилей.',
    sections: {
      run: 'Запустите проверку',
    },
  },
}
