// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'

import PricingCard from '../components/PricingCard.vue'

const plans = [
  {
    id: 'free',
    name: 'Free',
    lead: 'For trying',
    monthly: 0,
    yearly: 0,
    features: ['One project'],
    cta: { label: 'Start' },
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 10,
    yearly: 96,
    features: ['Everything', 'Support'],
    cta: { label: 'Buy', href: '/buy' },
    featured: true,
    badge: 'Best value',
  },
]

describe('PricingCard', () => {
  const make = (props: Record<string, unknown> = {}) =>
    mount(PricingCard, { props: { plans, label: 'Pricing', ...props } })

  it('is a section labelled by its heading, with a heading per plan below it', () => {
    const wrapper = make()
    const heading = wrapper.find('h2')

    expect(wrapper.find('section').attributes('aria-labelledby')).toBe(heading.attributes('id'))
    expect(heading.text()).toBe('Pricing')
    expect(wrapper.findAll('h3').map((h) => h.text())).toEqual(['Free', 'Pro'])
    const first = wrapper.find('article')
    expect(first.attributes('aria-labelledby')).toBe(wrapper.find('h3').attributes('id'))
  })

  it('moves plan headings with headingLevel', () => {
    const wrapper = make({ headingLevel: 3 })

    expect(wrapper.find('h3').text()).toBe('Pricing')
    expect(wrapper.findAll('h4')).toHaveLength(2)
  })

  it('renders lead, features and the per-period label', () => {
    const wrapper = make()

    expect(wrapper.text()).toContain('For trying')
    expect(wrapper.text()).toContain('Support')
    expect(wrapper.text()).toContain('/month')
  })

  it('shows prices as currency, with cents only when needed', () => {
    const wrapper = make({
      plans: [{ ...plans[1]!, monthly: 9.5 }],
    })

    expect(wrapper.find('.pc-amount').text()).toBe('$9.50')
    expect(
      make()
        .findAll('.pc-amount')
        .map((a) => a.text()),
    ).toEqual(['$0', '$10'])
    expect(make({ currency: 'EUR', locale: 'de-DE' }).find('.pc-amount').text()).toContain('€')
  })

  it('marks only the featured plan, in words', () => {
    const wrapper = make()
    const [free, pro] = wrapper.findAll('article')

    expect(free!.classes()).not.toContain('is-featured')
    expect(free!.find('.pc-badge').exists()).toBe(false)
    expect(pro!.classes()).toContain('is-featured')
    expect(pro!.find('.pc-badge').text()).toBe('Best value')
  })

  it('falls back to a default badge text', () => {
    const wrapper = make({ plans: [{ ...plans[1]!, badge: undefined }] })

    expect(wrapper.find('.pc-badge').text()).toBe('Popular')
  })

  it('switches every price and announces it with the period model', async () => {
    const wrapper = make({ saveLabel: 'Save 20%' })
    expect(wrapper.text()).toContain('Save 20%')

    const yearly = wrapper
      .findAll('input[type="radio"]')
      .find((r) => (r.element as HTMLInputElement).value === 'yearly')!
    await yearly.setValue(true)
    await nextTick()

    expect(wrapper.emitted('update:period')).toEqual([['yearly']])
    await wrapper.setProps({ period: 'yearly' })
    await nextTick()
    expect(wrapper.findAll('.pc-amount').map((a) => a.text())).toEqual(['$0', '$96'])
    expect(wrapper.text()).toContain('/year')
    expect(wrapper.find('[role="status"]').text()).toBe('Yearly prices shown')
  })

  it('takes translated period and per labels', async () => {
    const wrapper = make({
      periodLabels: { monthly: 'Aylık', yearly: 'Yıllık' },
      perLabels: { monthly: '/ay', yearly: '/yıl' },
    })

    expect(wrapper.text()).toContain('Aylık')
    expect(wrapper.text()).toContain('/ay')
    await wrapper.setProps({ period: 'yearly' })
    expect(wrapper.find('[role="status"]').text()).toBe('Yıllık prices shown')
  })

  it('renders a link for a plan with an href and a button for the rest', () => {
    const [free, pro] = make().findAll('.pc-cta')

    expect(free!.element.tagName).toBe('BUTTON')
    expect(pro!.element.tagName).toBe('A')
    expect(pro!.attributes('href')).toBe('/buy')
  })

  it('emits select with the plan id for a button plan only', async () => {
    const wrapper = make()
    const [free, pro] = wrapper.findAll('.pc-cta')
    await free!.trigger('click')
    await pro!.trigger('click')

    expect(wrapper.emitted('select')).toEqual([['free']])
  })

  it('replaces a plan body through the plan slot and renders the footer', () => {
    const wrapper = mount(PricingCard, {
      props: { plans, label: 'Pricing' },
      slots: {
        plan: '<template #plan="{ plan, price, period }"><i class="s">{{ plan.id }}|{{ price }}|{{ period }}</i></template>',
        footer: '<p class="f">fine print</p>',
      },
    })

    expect(wrapper.findAll('.s').map((s) => s.text())).toEqual([
      'free|$0|monthly',
      'pro|$10|monthly',
    ])
    expect(wrapper.find('.f').text()).toBe('fine print')
  })
})
