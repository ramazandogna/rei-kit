// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'

import BentoCell from '../web/BentoCell.vue'
import BentoGrid from '../web/BentoGrid.vue'
import Dock from '../web/Dock.vue'

afterEach(() => vi.unstubAllGlobals())

describe('BentoGrid and BentoCell', () => {
  it('lays cells in document order with the grid properties', () => {
    const wrapper = mount(BentoGrid, {
      props: { columns: 3, rowHeight: '8rem', gap: 'lg' },
      slots: { default: () => [h(BentoCell, { title: 'A' }), h(BentoCell, { title: 'B' })] },
    })

    expect(wrapper.classes()).toContain('bg-cols-3')
    expect(wrapper.attributes('style')).toContain('--bg-row-h: 8rem')
    expect(wrapper.attributes('style')).toContain('--bg-gap: 1.5rem')
    expect(wrapper.findAll('.bc').map((c) => c.text())).toEqual(['A', 'B'])
  })

  it('becomes a list of list items with as="ul"', () => {
    const wrapper = mount(BentoGrid, {
      props: { as: 'ul' },
      slots: { default: () => h(BentoCell, { title: 'A' }) },
    })

    expect(wrapper.element.tagName).toBe('UL')
    expect(wrapper.find('.bc').element.tagName).toBe('LI')
  })

  it('clamps a cell wider than the grid', () => {
    const wrapper = mount(BentoGrid, {
      props: { columns: 2 },
      slots: { default: () => h(BentoCell, { col: 4, title: 'Wide' }) },
    })

    expect(wrapper.find('.bc').classes()).toContain('bc-c2')
    expect(wrapper.find('.bc').classes()).not.toContain('bc-c4')
  })

  it('renders a cell on its own as a div', () => {
    const wrapper = mount(BentoCell, { props: { col: 3, row: 2 } })

    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['bc-c3', 'bc-r2', 'surface']))
  })

  it('renders title at the chosen level, description, visual, default and footer', () => {
    const wrapper = mount(BentoCell, {
      props: { title: 'Themes', description: 'Ten palettes.', titleLevel: 4 },
      slots: { visual: '<i class="v" />', default: '<b class="d" />', footer: '<u class="f" />' },
    })

    expect(wrapper.find('h4').text()).toBe('Themes')
    expect(wrapper.find('p').text()).toBe('Ten palettes.')
    expect(wrapper.find('.bc-visual .v').exists()).toBe(true)
    expect(wrapper.find('.bc-text .d').exists()).toBe(true)
    expect(wrapper.find('.bc-foot .f').exists()).toBe(true)
  })

  it('renders no empty wrappers and no heading without content', () => {
    const wrapper = mount(BentoCell)

    expect(wrapper.find('.bc-visual').exists()).toBe(false)
    expect(wrapper.find('.bc-text').exists()).toBe(false)
    expect(wrapper.find('.bc-foot').exists()).toBe(false)
  })

  it('marks an interactive cell', () => {
    expect(mount(BentoCell, { props: { interactive: true } }).classes()).toContain(
      'bc--interactive',
    )
    expect(mount(BentoCell).classes()).not.toContain('bc--interactive')
  })
})

describe('Dock', () => {
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'mail', label: 'Mail', badge: 3 },
    { id: 'off', label: 'Off', disabled: true },
    { id: 'docs', label: 'Docs', href: '/docs' },
  ]
  const mountDock = (props: Record<string, unknown> = {}, attachTo?: HTMLElement) =>
    mount(Dock, { props: { items, label: 'Apps', ...props }, attachTo })

  it('is a named toolbar of buttons named by their labels', () => {
    const wrapper = mountDock({ items: items.slice(0, 3) })
    const toolbar = wrapper.find('[role="toolbar"]')

    expect(toolbar.attributes('aria-label')).toBe('Apps')
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.findAll('.dk-btn').map((b) => b.attributes('aria-label'))).toEqual([
      'Home',
      'Mail',
      'Off',
    ])
    expect(wrapper.find('.dk-btn').attributes('type')).toBe('button')
    expect(wrapper.findAll('li').every((li) => li.attributes('role') === 'none')).toBe(true)
  })

  it('becomes a nav of links when an item has an href', () => {
    const wrapper = mountDock()
    const link = wrapper.find('a.dk-btn')

    expect(wrapper.element.tagName).toBe('NAV')
    expect(wrapper.attributes('aria-label')).toBe('Apps')
    expect(link.attributes('href')).toBe('/docs')
  })

  it('is one tab stop, starting on the active item', () => {
    const wrapper = mountDock({ active: 'mail' })
    const stops = wrapper.findAll('.dk-btn').filter((b) => b.attributes('tabindex') === '0')

    expect(stops).toHaveLength(1)
    expect(stops[0]!.attributes('data-id')).toBe('mail')
  })

  it('marks the active item with aria-current and a dot', () => {
    const wrapper = mountDock({ active: 'home' })
    const [home, mail] = wrapper.findAll('.dk-btn')

    expect(home!.attributes('aria-current')).toBe('page')
    expect(home!.find('.dk-dot').exists()).toBe(true)
    expect(mail!.attributes('aria-current')).toBeUndefined()
  })

  it('shows a badge and disables a disabled button', () => {
    const wrapper = mountDock()
    const [, mail, off] = wrapper.findAll('.dk-btn')

    expect(mail!.find('.dk-badge').text()).toBe('3')
    expect(off!.attributes('disabled')).toBeDefined()
  })

  it('emits select for a button but not for a link', async () => {
    const wrapper = mountDock()
    const [home, , , docs] = wrapper.findAll('.dk-btn')
    await home!.trigger('click')
    await docs!.trigger('click')

    expect(wrapper.emitted('select')).toEqual([['home']])
  })

  it('walks with arrows, Home and End, skipping disabled items', async () => {
    const host = document.createElement('div')
    document.body.append(host)
    const wrapper = mountDock({}, host)
    const toolbar = wrapper.find('[role="toolbar"]')
    const focused = () => (document.activeElement as HTMLElement).dataset.id
    ;(wrapper.findAll('.dk-btn')[0]!.element as HTMLElement).focus()

    await toolbar.trigger('keydown', { key: 'ArrowRight' })
    expect(focused()).toBe('mail')
    await toolbar.trigger('keydown', { key: 'ArrowRight' })
    expect(focused()).toBe('docs')
    await toolbar.trigger('keydown', { key: 'ArrowRight' })
    expect(focused()).toBe('home')
    await toolbar.trigger('keydown', { key: 'ArrowLeft' })
    expect(focused()).toBe('docs')
    await toolbar.trigger('keydown', { key: 'Home' })
    expect(focused()).toBe('home')
    await toolbar.trigger('keydown', { key: 'End' })
    expect(focused()).toBe('docs')
    wrapper.unmount()
  })

  it('replaces the icon through the item slot', () => {
    const wrapper = mount(Dock, {
      props: { items: items.slice(0, 2), label: 'Apps', active: 'home' },
      slots: {
        item: ({ item, active }: { item: { id: string }; active: boolean }) =>
          h('i', { class: 'x' }, `${item.id}:${active}`),
      },
    })

    expect(wrapper.findAll('.x').map((x) => x.text())).toEqual(['home:true', 'mail:false'])
  })

  it('uses an icon component, else the first letter', () => {
    const Icon = defineComponent({ render: () => h('svg', { class: 'icon' }) })
    const wrapper = mountDock({ items: [{ id: 'a', label: 'Alpha', icon: Icon }, items[1]] })
    const [a, b] = wrapper.findAll('.dk-btn')

    expect(a!.find('svg.icon').exists()).toBe(true)
    expect(b!.text()).toContain('M')
  })

  it('swells toward the pointer, and not under reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {} }))
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => (cb(0), 1))
    vi.stubGlobal('cancelAnimationFrame', () => {})
    const wrapper = mountDock({ items: items.slice(0, 2) })
    const nodes = wrapper.findAll('.dk-item')
    nodes.forEach((n, i) => {
      n.element.getBoundingClientRect = () =>
        ({ left: i * 100, width: 40, top: 0, height: 40 }) as DOMRect
    })
    const move = () => {
      const event = new Event('pointermove', { bubbles: true }) as Event & Record<string, unknown>
      Object.assign(event, { clientX: 20, clientY: 0, pointerType: 'mouse' })
      wrapper.find('[role="toolbar"]').element.dispatchEvent(event)
    }

    move()
    const scale = (i: number) => wrapper.findAll('.dk-btn')[i]!.attributes('style')
    return wrapper.vm.$nextTick().then(() => {
      expect(scale(0)).toContain('--dk-s: 1.6')

      vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener() {} }))
      wrapper.find('[role="toolbar"]').element.dispatchEvent(new Event('pointerleave'))
      return wrapper.vm.$nextTick().then(() => {
        move()
        return wrapper.vm.$nextTick().then(() => expect(scale(0)).toContain('--dk-s: 1'))
      })
    })
  })

  it('grows only the focused item', async () => {
    const wrapper = mountDock({ items: items.slice(0, 2) })
    const [a, b] = wrapper.findAll('.dk-btn')
    await a!.trigger('focus')

    expect(a!.attributes('style')).toContain('--dk-s: 1.25')
    expect(b!.attributes('style')).toContain('--dk-s: 1;')
  })
})
