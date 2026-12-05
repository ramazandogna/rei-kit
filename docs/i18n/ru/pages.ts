/** Каталог, темы, оформление страниц компонентов, таблица свойств и сцена. */

/** Русская форма числа: one — 1, few — 2–4, many — остальные. */
function plural(n: number, one: string, few: string, many: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few
  return many
}

export default {
  catalog: {
    title: 'Компоненты',
    lead: (count: number, categories: number) =>
      `Доступных компонентов Vue: ${count}, в категориях: ${categories}. Каждый перекрашивается вашей палитрой и материалом. Выберите любой, чтобы увидеть его вживую.`,
    filterLabel: 'Фильтр компонентов',
    filterPlaceholder: 'combobox, date, table…',
    categoriesLabel: 'Категории',
    filterByCategory: 'Фильтр по категории',
    all: (count: number) => `Все ${count}`,
    chip: (category: string, count: number) => `${category} ${count}`,
    shown: (count: number) =>
      `Показано ${count} ${plural(count, 'компонент', 'компонента', 'компонентов')}`,
    noneIn: (query: string, category: string) => `Нет «${query}» в категории «${category}»`,
    matchesElsewhere: (count: number) =>
      `${plural(count, 'Совпадение', 'Совпадения', 'Совпадений')} в других категориях: ${count}.`,
    searchAll: 'Искать во всех категориях',
    noMatch: 'Нет подходящих компонентов',
    nothingCalled: (query: string) => `Ничего не называется и не описано как «${query}».`,
    clearFilter: 'Сбросить фильтр',
    new: 'Новое',
    /** Отображаемые названия по английскому названию категории в виде slug. */
    categories: {
      actions: 'Действия',
      'text-inputs': 'Текстовые поля',
      'choice-controls': 'Элементы выбора',
      selection: 'Выбор из списка',
      'dates-and-times': 'Даты и время',
      'status-and-display': 'Статусы и отображение',
      'layout-and-surfaces': 'Раскладка и поверхности',
      'data-and-charts': 'Данные и графики',
      feedback: 'Обратная связь',
      navigation: 'Навигация',
      overlays: 'Оверлеи',
      'disclosure-and-tables': 'Раскрытие и таблицы',
      'desk-and-editing': 'Рабочий стол и редактирование',
      'app-shell': 'Каркас приложения',
      motion: 'Анимация',
      effects: 'Эффекты',
      chat: 'Чат',
      install: 'Установка',
      more: 'Ещё',
    } as Record<string, string>,
  },
  themes: {
    title: 'Темы',
    lead: 'Четыре материала, десять палитр, светлый и тёмный режимы. Одна и та же разметка.',
    material: 'Материал',
    palette: 'Палитра',
    mode: 'Режим',
    light: 'Светлый',
    dark: 'Тёмный',
    system: 'Системный',
    rtl: 'Справа налево',
    note: 'Применяется ко всему сайту по мере выбора.',
    useIt: 'Применить',
    palettes: 'Палитры',
    origin: 'Происхождение',
    lightRoles: 'Роли в светлом режиме',
    darkRoles: 'Роли в тёмном режиме',
  },
  component: {
    components: 'Компоненты',
    breadcrumb: 'Хлебные крошки',
    copyImport: 'Скопировать импорт',
    copied: 'Скопировано',
    copyError: 'Не удалось скопировать',
    source: 'Исходный код',
    preview: 'Предпросмотр',
    api: 'API',
    props: 'Свойства',
    slots: 'Слоты',
    emits: 'События',
    accessibility: 'Доступность',
    which: 'Какой выбрать?',
    keyboard: 'Клавиатура',
    previous: 'Назад',
    next: 'Далее',
    backToStart: 'В начало',
    nextCategory: (category: string) => `Следующая категория · ${category}`,
    pairLabel: 'Предыдущий и следующий компонент',
    moreLabel: 'Другие компоненты',
  },
  propTable: {
    prop: 'Свойство',
    name: 'Имя',
    type: 'Тип',
    payload: 'Данные',
    default: 'По умолчанию',
    note: 'Примечание',
    required: 'обязательное',
    noProps: 'Свойств нет. Управляется слотами.',
    props: (n: number, entry: string) =>
      `${n} ${plural(n, 'свойство', 'свойства', 'свойств')} · ${entry}`,
    slots: (n: number) => `${n} ${plural(n, 'слот', 'слота', 'слотов')}`,
    events: (n: number) => `${n} ${plural(n, 'событие', 'события', 'событий')}`,
    caption: (section: 'props' | 'slots' | 'emits', name: string) =>
      `${{ props: 'Свойства', slots: 'Слоты', emits: 'События' }[section]} компонента ${name}`,
  },
  stage: {
    previewOf: (name: string) => `Предпросмотр: ${name}`,
    tools: 'Инструменты предпросмотра',
    materialGroup: 'Материал для этого предпросмотра',
    sideBySide: 'Рядом',
    ai: 'ИИ',
    code: 'Код',
    leaveTitle: 'Этот предпросмотр остаётся здесь',
    leaveBody:
      'Ссылки в предпросмотре не переходят никуда, поэтому покинуть страницу отсюда нельзя.',
    close: 'Закрыть',
    aiPrompt: 'Промпт для ИИ',
    drawerHeading: (which: 'ai' | 'code', name: string) =>
      `${which === 'ai' ? 'Промпт для ИИ' : 'Код'}: ${name}`,
    tabsLabel: 'Код или промпт для ИИ',
    closeDrawer: (which: 'ai' | 'code') => `Закрыть ${which === 'ai' ? 'промпт для ИИ' : 'код'}`,
  },
}
