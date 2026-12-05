import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { BaseDrawer, BaseModal } from '../web/index'

/* The shell behind BaseModal and BaseDrawer, at the edges that hurt: a dialog
   that mounts already open, two stacked, an app that styles <body> itself,
   and a toggle faster than a render. */

const host = () => {
  const app = document.createElement('div')
  app.id = 'app'
  app.innerHTML = '<button id="trigger">open</button>'
  document.body.append(app)
  return app
}

const modal = (props: Record<string, unknown> = {}) =>
  mount(BaseModal, {
    props: { title: 'Dialog', closeLabel: 'Close', modelValue: true, ...props },
    slots: { default: '<button class="inner">inside</button>' },
    attachTo: document.body,
  })

// Every dialog left mounted would keep holding the page lock.
enableAutoUnmount(afterEach)

afterEach(() => {
  document.body.innerHTML = ''
  document.body.removeAttribute('style')
})

describe('useDialogShell', () => {
  it('holds the page when it mounts already open', async () => {
    const app = host()
    const w = modal()
    await nextTick()
    await nextTick()

    expect(document.body.style.overflow).toBe('hidden')
    expect(app.hasAttribute('inert')).toBe(true)
    expect(document.querySelector('.rk-modal-panel')!.contains(document.activeElement)).toBe(true)

    w.unmount()
    expect(document.body.style.overflow).toBe('')
    expect(app.hasAttribute('inert')).toBe(false)
  })

  it('keeps the page locked under the outer dialog when the inner one closes', async () => {
    host()
    const outer = modal()
    const inner = mount(BaseDrawer, {
      props: { title: 'Inner', closeLabel: 'Close', modelValue: true },
      attachTo: document.body,
    })
    await nextTick()

    await inner.setProps({ modelValue: false })
    expect(document.body.style.overflow).toBe('hidden')

    await outer.setProps({ modelValue: false })
    expect(document.body.style.overflow).toBe('')
    inner.unmount()
    outer.unmount()
  })

  it('gives the app back its own overflow, rather than clearing it', async () => {
    document.body.style.overflow = 'clip'
    const w = modal()
    await nextTick()
    expect(document.body.style.overflow).toBe('hidden')

    await w.setProps({ modelValue: false })
    expect(document.body.style.overflow).toBe('clip')
    w.unmount()
  })

  it('leaves nothing inert when it opens and closes within one tick', async () => {
    const app = host()
    const w = modal({ modelValue: false })
    w.setProps({ modelValue: true })
    await nextTick()
    w.setProps({ modelValue: false })
    await nextTick()
    await nextTick()

    expect(app.hasAttribute('inert')).toBe(false)
    expect(document.body.style.overflow).toBe('')
    w.unmount()
  })

  it('hands focus back to what opened it', async () => {
    host()
    const trigger = document.getElementById('trigger')!
    trigger.focus()
    const w = modal({ modelValue: false })
    await w.setProps({ modelValue: true })
    await nextTick()
    await w.setProps({ modelValue: false })

    expect(document.activeElement).toBe(trigger)
    w.unmount()
  })
})
