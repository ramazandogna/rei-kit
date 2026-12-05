// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'

import AnimatedBeam from '../motion/AnimatedBeam.vue'
import BorderBeam from '../motion/BorderBeam.vue'
import HeroBackdrop from '../motion/HeroBackdrop.vue'
import SpotlightCard from '../motion/SpotlightCard.vue'
import TiltCard from '../motion/TiltCard.vue'

let observers: { cb: IntersectionObserverCallback; disconnect: () => void }[] = []

function stubEnvironment(reduced: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: reduced && query.includes('reduce'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    })),
  )
  observers = []
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      disconnect = vi.fn<() => void>()
      constructor(cb: IntersectionObserverCallback) {
        observers.push({ cb, disconnect: this.disconnect })
      }
      observe() {}
    },
  )
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    cb(0)
    return 1
  })
  vi.stubGlobal('cancelAnimationFrame', () => {})
}

const see = (visible: boolean) =>
  observers.forEach((o) =>
    o.cb([{ isIntersecting: visible } as IntersectionObserverEntry], {} as IntersectionObserver),
  )

afterEach(() => vi.unstubAllGlobals())

describe('AnimatedBeam', () => {
  const rect = (left: number, top: number, w = 10, h = 10) =>
    ({ left, top, width: w, height: h, right: left + w, bottom: top + h }) as DOMRect

  function setup(props: Record<string, unknown> = {}) {
    const box = document.createElement('div')
    const a = document.createElement('div')
    const b = document.createElement('div')
    box.append(a, b)
    document.body.append(box)
    box.getBoundingClientRect = () => rect(0, 0, 200, 100)
    a.getBoundingClientRect = () => rect(0, 40)
    b.getBoundingClientRect = () => rect(190, 40)

    return mount(AnimatedBeam, { props: { container: box, from: a, to: b, ...props } })
  }

  it('is decorative and draws a path between the two centres', async () => {
    stubEnvironment(false)
    const wrapper = setup()
    await nextTick()
    const svg = wrapper.find('svg')

    expect(svg.attributes('aria-hidden')).toBe('true')
    expect(svg.attributes('focusable')).toBe('false')
    expect(wrapper.find('.ab-beam').attributes('d')).toBe('M5,45 Q100,45 195,45')
  })

  it('bends the line by the curvature', async () => {
    stubEnvironment(false)
    const wrapper = setup({ curvature: 20 })
    await nextTick()

    expect(wrapper.find('.ab-base').attributes('d')).toBe('M5,45 Q100,65 195,45')
  })

  it('draws nothing until it has both ends', () => {
    stubEnvironment(false)
    const wrapper = mount(AnimatedBeam)

    expect(wrapper.find('path').exists()).toBe(false)
  })

  it('caps one pass at 2.4s unless it loops', () => {
    stubEnvironment(false)
    expect(setup({ duration: 10 }).find('svg').attributes('style')).toContain('--ab-dur: 2.4s')
    expect(setup({ duration: 10, loop: true }).find('svg').attributes('style')).toContain(
      '--ab-dur: 10s',
    )
  })

  it('exposes loop, paused and reverse as classes', () => {
    stubEnvironment(false)
    const wrapper = setup({ loop: true, paused: true, reverse: true })

    expect(wrapper.find('svg').classes()).toEqual(
      expect.arrayContaining(['ab--loop', 'ab--paused', 'ab--reverse']),
    )
  })

  it('pauses while offscreen, and not at all under reduced motion', async () => {
    stubEnvironment(false)
    const wrapper = setup()
    see(false)
    await nextTick()
    expect(wrapper.find('svg').attributes('data-paused')).toBeDefined()
    see(true)
    await nextTick()
    expect(wrapper.find('svg').attributes('data-paused')).toBeUndefined()

    stubEnvironment(true)
    setup()
    expect(observers).toHaveLength(0)
  })

  it('removes its resize listener on unmount', () => {
    stubEnvironment(false)
    const remove = vi.spyOn(window, 'removeEventListener')
    setup().unmount()

    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function))
  })
})

describe('BorderBeam', () => {
  it('wraps its slot and maps its props to custom properties', () => {
    stubEnvironment(false)
    const wrapper = mount(BorderBeam, {
      props: { from: 'positive', to: 'warning', radius: 'shell', width: 3 },
      slots: { default: '<p>inside</p>' },
    })
    const style = wrapper.attributes('style')

    expect(wrapper.text()).toBe('inside')
    expect(style).toContain('--bb-from: var(--color-positive)')
    expect(style).toContain('--bb-to: var(--color-warning)')
    expect(style).toContain('--bb-r: var(--radius-shell)')
    expect(style).toContain('--bb-w: 3')
  })

  it('turns twice then rests: duration is capped unless it loops', () => {
    stubEnvironment(false)
    expect(mount(BorderBeam, { props: { duration: 9 } }).attributes('style')).toContain(
      '--bb-dur: 2.4s',
    )
    const looping = mount(BorderBeam, { props: { duration: 9, loop: true } })
    expect(looping.attributes('style')).toContain('--bb-dur: 9s')
    expect(looping.classes()).toContain('bb--loop')
  })

  it('renders as another element and carries paused and reverse', () => {
    stubEnvironment(false)
    const wrapper = mount(BorderBeam, { props: { as: 'section', paused: true, reverse: true } })

    expect(wrapper.element.tagName).toBe('SECTION')
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['bb--paused', 'bb--reverse']))
  })

  it('pauses offscreen and stays out of it under reduced motion', async () => {
    stubEnvironment(false)
    const wrapper = mount(BorderBeam)
    see(false)
    expect(wrapper.attributes('data-paused')).toBeDefined()
    see(true)
    expect(wrapper.attributes('data-paused')).toBeUndefined()

    stubEnvironment(true)
    mount(BorderBeam)
    expect(observers).toHaveLength(0)
  })

  it('stops watching on unmount', () => {
    stubEnvironment(false)
    const wrapper = mount(BorderBeam)
    const [observer] = observers
    wrapper.unmount()

    expect(observer!.disconnect).toHaveBeenCalled()
  })
})

describe('HeroBackdrop', () => {
  it('is a hidden layer under the slot', () => {
    stubEnvironment(false)
    const wrapper = mount(HeroBackdrop, { slots: { default: () => h('h1', 'Hello') } })
    const layer = wrapper.find('.hb-layer')

    expect(wrapper.find('h1').text()).toBe('Hello')
    expect(layer.attributes('aria-hidden')).toBe('true')
    expect(layer.classes()).toEqual(
      expect.arrayContaining(['hb--auto', 'hb--subtle', 'hb-fade--radial']),
    )
  })

  it('maps variant, intensity and fade to classes', () => {
    stubEnvironment(false)
    const layer = mount(HeroBackdrop, {
      props: { variant: 'aurora', intensity: 'bold', fade: 'bottom' },
    }).find('.hb-layer')

    expect(layer.classes()).toEqual(
      expect.arrayContaining(['hb--aurora', 'hb--bold', 'hb-fade--bottom']),
    )
  })

  it('is still unless it is told to move, and loops only on request', () => {
    stubEnvironment(false)
    const still = mount(HeroBackdrop, { props: { animate: false } }).find('.hb-layer')
    const loops = mount(HeroBackdrop, { props: { loop: true } }).find('.hb-layer')

    expect(still.classes()).toContain('hb--still')
    expect(mount(HeroBackdrop).find('.hb-layer').classes()).not.toContain('hb--loop')
    expect(loops.classes()).toContain('hb--loop')
  })

  it('does not watch visibility when still or under reduced motion', () => {
    stubEnvironment(false)
    mount(HeroBackdrop, { props: { animate: false } })
    expect(observers).toHaveLength(0)
    stubEnvironment(true)
    mount(HeroBackdrop)
    expect(observers).toHaveLength(0)
    stubEnvironment(false)
    const wrapper = mount(HeroBackdrop)
    see(false)
    expect(wrapper.find('.hb-layer').attributes('data-paused')).toBeDefined()
  })

  it('renders as another element', () => {
    stubEnvironment(false)
    expect(mount(HeroBackdrop, { props: { as: 'header' } }).element.tagName).toBe('HEADER')
  })
})

describe('SpotlightCard', () => {
  const move = (wrapper: ReturnType<typeof mount>, pointerType: string) => {
    const event = new Event('pointermove', { bubbles: true }) as Event & Record<string, unknown>
    Object.assign(event, { clientX: 30, clientY: 20, pointerType })
    wrapper.element.dispatchEvent(event)
  }

  it('renders the slot with a decorative glow and ring', () => {
    stubEnvironment(false)
    const wrapper = mount(SpotlightCard, { slots: { default: '<h3>Fast</h3>' } })

    expect(wrapper.find('h3').text()).toBe('Fast')
    expect(wrapper.find('.sc-glow').attributes('aria-hidden')).toBe('true')
    expect(wrapper.find('.sc-ring').attributes('aria-hidden')).toBe('true')
  })

  it('drops the ring with border off, and sets size and intensity', () => {
    stubEnvironment(false)
    const wrapper = mount(SpotlightCard, { props: { border: false, size: 200, intensity: 0.3 } })

    expect(wrapper.find('.sc-ring').exists()).toBe(false)
    expect(wrapper.classes()).not.toContain('sc--ring')
    expect(wrapper.attributes('style')).toContain('--sc-size: 200')
    expect(wrapper.attributes('style')).toContain('--sc-int: 0.3')
  })

  it('follows a mouse, ignores a finger, and returns on leave and focus', () => {
    stubEnvironment(false)
    const wrapper = mount(SpotlightCard)
    const el = wrapper.element as HTMLElement
    el.getBoundingClientRect = () => ({ left: 10, top: 5 }) as DOMRect

    move(wrapper, 'touch')
    expect(el.style.getPropertyValue('--sx')).toBe('')
    move(wrapper, 'mouse')
    expect(el.style.getPropertyValue('--sx')).toBe('20px')
    expect(el.style.getPropertyValue('--sy')).toBe('15px')

    el.dispatchEvent(new Event('pointerleave'))
    expect(el.style.getPropertyValue('--sx')).toBe('')
    move(wrapper, 'mouse')
    el.dispatchEvent(new Event('focusin'))
    expect(el.style.getPropertyValue('--sy')).toBe('')
  })

  it('takes padding and element', () => {
    stubEnvironment(false)
    const wrapper = mount(SpotlightCard, { props: { as: 'article', padding: 'lg' } })

    expect(wrapper.element.tagName).toBe('ARTICLE')
    expect(wrapper.classes()).toContain('p-5')
    expect(mount(SpotlightCard, { props: { padding: 'none' } }).classes()).not.toContain('p-4')
  })
})

describe('TiltCard', () => {
  const move = (inner: Element, pointerType: string, x: number, y: number) => {
    const event = new Event('pointermove', { bubbles: true }) as Event & Record<string, unknown>
    Object.assign(event, { clientX: x, clientY: y, pointerType })
    inner.dispatchEvent(event)
  }

  it('renders the slot inside an inner surface with perspective and scale', () => {
    stubEnvironment(false)
    const wrapper = mount(TiltCard, {
      props: { perspective: 500, scale: 1.1 },
      slots: { default: '<h3>Pro</h3>' },
    })

    expect(wrapper.find('.tc-inner h3').text()).toBe('Pro')
    expect(wrapper.attributes('style')).toContain('--tc-persp: 500px')
    expect(wrapper.attributes('style')).toContain('--tc-scale: 1.1')
  })

  it('leans toward the pointer by at most max, and rests on leave', () => {
    stubEnvironment(false)
    const wrapper = mount(TiltCard, { props: { max: 10 } })
    const inner = wrapper.find('.tc-inner').element as HTMLElement
    inner.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect

    move(inner, 'mouse', 100, 0)
    expect(inner.style.getPropertyValue('--rx')).toBe('10')
    expect(inner.style.getPropertyValue('--ry')).toBe('10')

    inner.dispatchEvent(new Event('pointerleave'))
    expect(inner.style.getPropertyValue('--rx')).toBe('')
    expect(inner.style.getPropertyValue('--ga')).toBe('')
  })

  it('does not lean for a finger', () => {
    stubEnvironment(false)
    const inner = mount(TiltCard).find('.tc-inner').element as HTMLElement
    move(inner, 'touch', 10, 10)

    expect(inner.style.getPropertyValue('--rx')).toBe('')
  })

  it('shows the sheen unless glare is off, and renders as another element', () => {
    stubEnvironment(false)
    expect(mount(TiltCard).find('.tc-inner').classes()).toContain('tc--glare')
    expect(
      mount(TiltCard, { props: { glare: false } })
        .find('.tc-inner')
        .classes(),
    ).not.toContain('tc--glare')
    expect(mount(TiltCard, { props: { as: 'li' } }).element.tagName).toBe('LI')
  })
})
