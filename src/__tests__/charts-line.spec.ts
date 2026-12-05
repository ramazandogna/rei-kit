// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'

import LineChart from '../components/LineChart.vue'
import Sparkline from '../components/Sparkline.vue'

afterEach(() => vi.unstubAllGlobals())

describe('Sparkline', () => {
  it('is an image named by a sentence built from the values', () => {
    const wrapper = mount(Sparkline, { props: { values: [12, 52, 48], label: 'Signups' } })
    const svg = wrapper.find('svg')

    expect(svg.attributes('role')).toBe('img')
    expect(svg.attributes('aria-label')).toBe('Signups: from 12 to 48, low 12, high 52')
  })

  it('formats numbers in the name with valueLabel', () => {
    const wrapper = mount(Sparkline, {
      props: { values: [1, 2], label: 'L', valueLabel: (n: number) => `$${n}` },
    })

    expect(wrapper.find('svg').attributes('aria-label')).toBe('L: from $1 to $2, low $1, high $2')
  })

  it('renders nothing for no values', () => {
    expect(
      mount(Sparkline, { props: { values: [], label: 'L' } })
        .find('svg')
        .exists(),
    ).toBe(false)
  })

  it('draws a line that rises to the right as y falling', () => {
    const d = mount(Sparkline, { props: { values: [0, 10], label: 'L', height: 32 } })
      .find('.sl-line')
      .attributes('d')

    expect(d).toBe('M0.00,29.00 L100.00,3.00')
  })

  it('centres a single value and survives a flat series', () => {
    const one = mount(Sparkline, { props: { values: [5], label: 'L' } })
    const flat = mount(Sparkline, { props: { values: [4, 4, 4], label: 'L' } })

    expect(one.find('.sl-line').attributes('d')).toMatch(/^M50\.00,/)
    expect(flat.find('.sl-line').attributes('d')).not.toContain('NaN')
  })

  it('pins the scale with min and max', () => {
    const d = mount(Sparkline, { props: { values: [5], label: 'L', min: 0, max: 10, height: 32 } })
      .find('.sl-line')
      .attributes('d')

    expect(d).toBe('M50.00,16.00')
  })

  it('draws the area and the last-value dot only when asked', () => {
    const plain = mount(Sparkline, { props: { values: [1, 2], label: 'L', showLast: false } })
    const rich = mount(Sparkline, { props: { values: [1, 2], label: 'L', area: true } })

    expect(plain.find('.sl-area').exists()).toBe(false)
    expect(plain.find('.sl-dot').exists()).toBe(false)
    expect(rich.find('.sl-area').exists()).toBe(true)
    expect(rich.find('.sl-dot').attributes('aria-hidden')).toBe('true')
  })

  it('takes its colour from a role and its height from a prop', () => {
    const wrapper = mount(Sparkline, {
      props: { values: [1, 2], label: 'L', tone: 'negative', height: 20 },
    })

    expect(wrapper.attributes('style')).toContain('--sl-tone: var(--color-negative)')
    expect(wrapper.attributes('style')).toContain('height: 20px')
  })
})

describe('LineChart', () => {
  const props = {
    label: 'Signups',
    labels: ['Mon', 'Tue', 'Wed'],
    series: [
      { name: 'Web', values: [3, 6, 9] },
      { name: 'App', values: [1, 2, 3] },
    ],
  }
  const group = (w: ReturnType<typeof mount>) => w.find('[role="group"]')

  it('is a named group described by a table of every value', () => {
    const wrapper = mount(LineChart, { props })
    const g = group(wrapper)
    const table = wrapper.find('table')

    expect(g.attributes('aria-label')).toBe('Signups')
    expect(g.attributes('tabindex')).toBe('0')
    expect(g.attributes('aria-describedby')).toBe(table.attributes('id'))
    expect(table.find('caption').text()).toBe('Signups')
    expect(table.findAll('thead th').map((t) => t.text())).toEqual(['Label', 'Web', 'App'])
    expect(table.findAll('tbody tr').map((r) => r.text())).toEqual(['Mon31', 'Tue62', 'Wed93'])
  })

  it('hides the drawing from assistive tech', () => {
    const wrapper = mount(LineChart, { props })

    expect(
      wrapper
        .findAll('svg.lc-axes, svg.lc-plot')
        .every((s) => s.attributes('aria-hidden') === 'true'),
    ).toBe(true)
  })

  it('draws one line per series, the later ones dashed', () => {
    const lines = mount(LineChart, { props }).findAll('.lc-line')

    expect(lines).toHaveLength(2)
    expect(lines[0]!.attributes('stroke-dasharray')).toBeUndefined()
    expect(lines[1]!.attributes('stroke-dasharray')).toBe('6 4')
  })

  it('shows the legend for several series with its pattern, and hides it for one', () => {
    const many = mount(LineChart, { props })
    const one = mount(LineChart, { props: { ...props, series: [props.series[0]!] } })

    expect(many.findAll('.lc-legend li').map((l) => l.text())).toEqual(['Web', 'App'])
    expect(many.findAll('.lc-legend line')[1]!.attributes('stroke-dasharray')).toBe('6 4')
    expect(one.find('.lc-legend').exists()).toBe(false)
    expect(
      mount(LineChart, { props: { ...props, legend: false } })
        .find('.lc-legend')
        .exists(),
    ).toBe(false)
  })

  it('flips the axis when min is above max, so the smaller value sits higher', () => {
    const wrapper = mount(LineChart, {
      props: { ...props, series: [props.series[0]!], min: 10, max: 0 },
    })
    const ticks = wrapper.findAll('.lc-tick').map((t) => t.text())
    const ys = [
      ...wrapper
        .find('.lc-line')
        .attributes('d')!
        .matchAll(/,([\d.]+)/g),
    ].map((m) => Number(m[1]))

    expect(ticks.slice(0, 5)).toEqual(['10', '7.5', '5', '2.5', '0'])
    expect(ys[0]).toBeLessThan(ys.at(-1)!)
  })

  it('draws an area only when asked', () => {
    expect(mount(LineChart, { props }).find('.lc-area').exists()).toBe(false)
    expect(mount(LineChart, { props: { ...props, area: true } }).findAll('.lc-area')).toHaveLength(
      2,
    )
  })

  it('walks the points with the keyboard and reads the one it is on', async () => {
    const wrapper = mount(LineChart, { props })
    const g = group(wrapper)
    const status = () => wrapper.find('[role="status"]').text()

    expect(status()).toBe('')
    await g.trigger('keydown', { key: 'ArrowRight' })
    expect(status()).toBe('Signups, Mon: Web 3, App 1')
    await g.trigger('keydown', { key: 'ArrowRight' })
    expect(status()).toContain('Tue')
    await g.trigger('keydown', { key: 'End' })
    expect(status()).toContain('Wed')
    await g.trigger('keydown', { key: 'ArrowRight' })
    expect(status()).toContain('Wed')
    await g.trigger('keydown', { key: 'Home' })
    expect(status()).toContain('Mon')
    await g.trigger('keydown', { key: 'Escape' })
    expect(status()).toBe('')
  })

  it('starts from the end with ArrowLeft', async () => {
    const wrapper = mount(LineChart, { props })
    await group(wrapper).trigger('keydown', { key: 'ArrowLeft' })

    expect(wrapper.find('[role="status"]').text()).toContain('Wed')
  })

  it('emits select with the index on Enter and ignores it with nothing active', async () => {
    const wrapper = mount(LineChart, { props })
    const g = group(wrapper)
    await g.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')).toBeUndefined()

    await g.trigger('keydown', { key: 'ArrowRight' })
    await g.trigger('keydown', { key: 'ArrowRight' })
    await g.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')).toEqual([[1]])
  })

  it('shows a tooltip for the active point and hides it on blur', async () => {
    const wrapper = mount(LineChart, { props })
    const g = group(wrapper)
    await g.trigger('keydown', { key: 'Home' })

    expect(wrapper.find('.lc-tip').text()).toContain('Mon')
    expect(wrapper.find('.lc-tip').attributes('aria-hidden')).toBe('true')
    await g.trigger('blur')
    expect(wrapper.find('.lc-tip').exists()).toBe(false)
  })

  it('lets a slot replace the tooltip', async () => {
    const wrapper = mount(LineChart, {
      props,
      slots: { tooltip: '<template #tooltip="{ label }"><b class="x">{{ label }}!</b></template>' },
    })
    await group(wrapper).trigger('keydown', { key: 'Home' })

    expect(wrapper.find('.x').text()).toBe('Mon!')
  })

  it('formats values with valueLabel everywhere', () => {
    const wrapper = mount(LineChart, { props: { ...props, valueLabel: (n: number) => `${n}u` } })

    expect(wrapper.find('tbody').text()).toContain('9u')
    expect(wrapper.find('.lc-tick').text()).toMatch(/u$/)
  })

  it('starts the scale at zero', () => {
    const wrapper = mount(LineChart, {
      props: { ...props, series: [{ name: 'A', values: [50, 60] }] },
    })

    expect(wrapper.findAll('.lc-tick')[0]!.text()).toBe('0')
  })

  it('draws immediately without animation, and on first sight with it', () => {
    let seen: IntersectionObserverCallback | undefined
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          seen = cb
        }
        observe() {}
        disconnect() {}
      },
    )
    const wrapper = mount(LineChart, { props })
    expect(wrapper.classes()).not.toContain('lc--drawn')
    seen!([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)

    return wrapper.vm.$nextTick().then(() => {
      expect(wrapper.classes()).toContain('lc--drawn')
      expect(mount(LineChart, { props: { ...props, animate: false } }).classes()).toContain(
        'lc--drawn',
      )
    })
  })

  it('draws a smooth curve by default and straight segments when linear', () => {
    const smooth = mount(LineChart, { props }).find('.lc-line').attributes('d')
    const linear = mount(LineChart, { props: { ...props, curve: 'linear' } })
      .find('.lc-line')
      .attributes('d')

    expect(smooth).toContain('C')
    expect(linear).not.toContain('C')
  })

  it('survives a single point and empty series', () => {
    const wrapper = mount(LineChart, {
      props: { label: 'L', labels: ['a'], series: [{ name: 'S', values: [1] }] },
    })
    const empty = mount(LineChart, { props: { label: 'L', labels: [], series: [] } })

    expect(wrapper.html()).not.toContain('NaN')
    expect(empty.find('table').exists()).toBe(true)
  })
})
