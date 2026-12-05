import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { TextShimmer } from '../motion'
import { BackToTop, PageContents } from '../web'

/* jsdom has no layout: the page's height and scroll position are set by
   hand, and requestAnimationFrame runs the measurement at once. The first
   measurement waits for the paint (a timer after the frame): `painted`. */
const painted = () => new Promise((resolve) => setTimeout(resolve)).then(() => nextTick())

function page({ height, y }: { height: number; y: number }) {
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: height,
  })
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: 1000 })
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y })
}

vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
  callback(0)
  return 1
})

afterEach(() => {
  document.body.innerHTML = ''
  vi.restoreAllMocks()
})

describe('BackToTop', () => {
  it('shows how far down the page is, as a number and as the ring', async () => {
    page({ height: 3000, y: 500 })
    const wrapper = mount(BackToTop, { props: { label: 'Back to top' } })
    await painted()

    expect(wrapper.text()).toContain('25%')
    expect(wrapper.attributes('style')).toContain('--rk-totop-progress: 25')
    expect(wrapper.attributes('aria-label')).toBe('Back to top')

    page({ height: 3000, y: 2000 })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(wrapper.text()).toContain('100%')
  })

  it('reads no layout while mounting, only after the first paint', async () => {
    page({ height: 3000, y: 500 })
    const height = vi.fn<() => number>(() => 3000)
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      get: height,
    })
    const wrapper = mount(BackToTop, { props: { label: 'Back to top' } })
    expect(height).not.toHaveBeenCalled()

    await painted()
    expect(height).toHaveBeenCalled()
    expect(wrapper.text()).toContain('25%')
  })

  it('stays hidden until the page has scrolled past the threshold', async () => {
    page({ height: 3000, y: 100 })
    const wrapper = mount(BackToTop, { props: { label: 'Back to top', threshold: 240 } })
    await painted()
    expect(wrapper.classes()).not.toContain('is-shown')

    page({ height: 3000, y: 400 })
    window.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(wrapper.classes()).toContain('is-shown')
  })

  it('scrolls to the top and moves focus to the element it names', async () => {
    page({ height: 3000, y: 1500 })
    const main = document.createElement('main')
    main.id = 'top-main'
    document.body.append(main)
    const scrollTo = vi.fn<(options?: ScrollToOptions) => void>()
    window.scrollTo = scrollTo as typeof window.scrollTo

    const wrapper = mount(BackToTop, {
      props: { label: 'Back to top', for: 'top-main' },
      attachTo: document.body,
    })
    await wrapper.trigger('click')

    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
    expect(main.getAttribute('tabindex')).toBe('-1')
    expect(document.activeElement).toBe(main)
    wrapper.unmount()
  })
})

describe('PageContents', () => {
  const items = [
    { id: 'pc-a', label: 'First' },
    { id: 'pc-b', label: 'Second' },
    { id: 'pc-b1', label: 'Second, part one', level: 2 as const },
  ]

  function sections() {
    for (const [index, item] of items.entries()) {
      const el = document.createElement('section')
      el.id = item.id
      el.getBoundingClientRect = () =>
        ({ top: index * 400 - 600, bottom: index * 400 - 200 }) as DOMRect
      el.scrollIntoView = vi.fn<(arg?: boolean | ScrollIntoViewOptions) => void>()
      document.body.append(el)
    }
  }

  it('names the navigation and lists every section with a link to it', () => {
    page({ height: 5000, y: 0 })
    const wrapper = mount(PageContents, { props: { items, label: 'On this page' } })

    expect(wrapper.find('nav').attributes('aria-label')).toBe('On this page')
    expect(wrapper.findAll('a').map((a) => a.attributes('href'))).toEqual([
      '#pc-a',
      '#pc-b',
      '#pc-b1',
    ])
    expect(wrapper.findAll('.rk-contents-tick')).toHaveLength(3)
  })

  it('marks the section under the reading line as the current one', async () => {
    page({ height: 5000, y: 600 })
    sections()
    const wrapper = mount(PageContents, { props: { items, label: 'On this page' } })
    await painted()

    // The reading line is 350px down; pc-b1 spans 200..600.
    expect(wrapper.find('[aria-current="location"]').attributes('href')).toBe('#pc-b1')
    // Its parent is drawn as the parent of the current one.
    expect(wrapper.findAll('a')[1]!.classes()).toContain('is-parent')
  })

  it('jumps to a section and moves focus there', async () => {
    page({ height: 5000, y: 0 })
    sections()
    const wrapper = mount(PageContents, {
      props: { items, label: 'On this page' },
      attachTo: document.body,
    })

    await wrapper.findAll('a')[1]!.trigger('click')
    const target = document.getElementById('pc-b')!

    expect(target.scrollIntoView).toHaveBeenCalled()
    expect(document.activeElement).toBe(target)
    expect(wrapper.emitted('change')?.at(-1)).toEqual(['pc-b'])
    expect(wrapper.find('[aria-current="location"]').attributes('href')).toBe('#pc-b')
    wrapper.unmount()
  })
})

describe('TextShimmer', () => {
  it('keeps the words as text and only moves the colour', () => {
    const wrapper = mount(TextShimmer, { slots: { default: 'rei-kit' }, props: { duration: 4 } })

    expect(wrapper.text()).toBe('rei-kit')
    expect(wrapper.attributes('style')).toContain('--rk-shimmer-duration: 4s')
  })

  it('holds still when paused', () => {
    const wrapper = mount(TextShimmer, { slots: { default: 'rei-kit' }, props: { paused: true } })
    expect(wrapper.classes()).toContain('is-paused')
  })
})
