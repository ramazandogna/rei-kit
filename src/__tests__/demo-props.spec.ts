import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import { OfflineBanner, TourShell } from '../app/index'
import InstallPrompt from '../pwa/InstallPrompt.vue'
import InstallSettings from '../pwa/InstallSettings.vue'

describe('forced demo state', () => {
  it('OfflineBanner follows `offline` over the browser', () => {
    const on = mount(OfflineBanner, { props: { label: 'Gone', offline: true } })
    expect(on.text()).toBe('Gone')
    const off = mount(OfflineBanner, { props: { label: 'Gone', offline: false } })
    expect(off.find('p').exists()).toBe(false)
  })

  it('InstallPrompt shows when `open` and reports the answer', async () => {
    const w = mount(InstallPrompt, {
      props: {
        storageKey: 'demo-open',
        title: 'T',
        body: 'B',
        action: 'Install',
        later: 'Later',
        open: true,
      },
    })
    expect(w.text()).toContain('Install')
    await w.findAll('button')[1]!.trigger('click')
    expect(w.emitted('dismiss')).toHaveLength(1)
  })

  it('InstallSettings renders the forced state', () => {
    const props = {
      title: 'App',
      label: 'Put it here',
      installedLabel: 'Done',
      body: 'b',
      iosBody: 'ios',
      action: 'Go',
    }
    expect(mount(InstallSettings, { props: { ...props, state: 'available' } }).text()).toContain(
      'Go',
    )
    expect(mount(InstallSettings, { props: { ...props, state: 'installed' } }).text()).toContain(
      'Done',
    )
    expect(mount(InstallSettings, { props: { ...props, state: 'ios' } }).text()).toContain('ios')
  })

  it('TourShell dismisses on a click outside the column', async () => {
    const w = mount(TourShell, {
      attachTo: document.body,
      props: {
        modelValue: true,
        index: 0,
        total: 2,
        dialogLabel: 'Tour',
        skipLabel: 'Skip',
        backLabel: 'Back',
        nextLabel: 'Next',
        lastLabel: 'Done',
        stepLabel: (n: number) => `Step ${n}`,
      },
    })
    document.body.querySelector<HTMLElement>('[role="dialog"]')!.click()
    expect(w.emitted('dismiss')).toHaveLength(1)
    w.unmount()
  })
})
