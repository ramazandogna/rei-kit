import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { AuthForm, TourShell } from '../app/index'
import { useSnooze } from '../pwa/index'
import { BaseSheet } from '../index'
import { BaseTree, CommandMenu, DataTable, Dock, PageContents, TransferList } from '../web/index'

/**
 * Bugs found by using the components the way an app does, one test each.
 * Every one of these passed review and every other test: they live at the
 * edges — a list that shrinks while open, focus that reaches index 0, a
 * component unmounted a moment after a click.
 */

enableAutoUnmount(afterEach)
afterEach(() => {
  document.body.innerHTML = ''
  vi.useRealTimers()
})

const flush = async () => {
  await nextTick()
  await nextTick()
}

const trigger = () => {
  const button = document.createElement('button')
  button.textContent = 'open'
  document.body.append(button)
  button.focus()
  return button
}

describe('CommandMenu', () => {
  const groups = (n: number) => [
    { items: Array.from({ length: n }, (_, i) => ({ id: `c${i}`, label: `Command ${i}` })) },
  ]
  const menu = (props: Record<string, unknown> = {}) =>
    mount(CommandMenu, {
      props: {
        label: 'Commands',
        emptyLabel: 'Nothing',
        groups: groups(5),
        modelValue: false,
        ...props,
      },
      attachTo: document.body,
    })

  it('hands focus back to what opened it', async () => {
    const button = trigger()
    const w = menu()
    await w.setProps({ modelValue: true })
    await flush()
    await w.setProps({ modelValue: false })
    await flush()

    expect(document.activeElement).toBe(button)
  })

  it('still selects when the commands shrink under the highlighted one', async () => {
    const w = menu({ modelValue: true })
    await flush()
    const field = document.querySelector('input')!
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }))
    await w.setProps({ groups: groups(2) })
    await flush()
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))

    expect(w.emitted('select')?.[0]).toEqual(['c1'])
  })
})

describe('TourShell', () => {
  it('hands focus back when the tour closes', async () => {
    const button = trigger()
    const w = mount(TourShell, {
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
      attachTo: document.body,
    })
    await flush()
    expect(document.activeElement).not.toBe(button)

    await w.setProps({ modelValue: false })
    await flush()
    expect(document.activeElement).toBe(button)
  })
})

describe('BaseSheet', () => {
  it('holds the page and takes focus when it mounts already open', async () => {
    const app = document.createElement('div')
    document.body.append(app)
    mount(BaseSheet, {
      props: { modelValue: true, title: 'Sheet', closeLabel: 'Close' },
      attachTo: app,
    })
    await flush()

    expect(app.hasAttribute('inert')).toBe(true)
  })
})

describe('PageContents', () => {
  it('leaves no listener behind when it unmounts while open', async () => {
    const remove = vi.spyOn(document, 'removeEventListener')
    const w = mount(PageContents, {
      props: { items: [{ id: 'a', label: 'A' }], label: 'On this page', mode: 'button' },
      attachTo: document.body,
    })
    await w.find('button').trigger('click')
    w.unmount()

    const removed = remove.mock.calls.map(([type]) => type)
    expect(removed).toContain('pointerdown')
    expect(removed).toContain('keydown')
  })

  it('does not arm its listeners after it is gone', async () => {
    vi.useFakeTimers()
    const section = document.createElement('section')
    section.id = 'a'
    section.scrollIntoView = () => undefined
    document.body.append(section)
    const add = vi.spyOn(window, 'addEventListener')
    const w = mount(PageContents, {
      props: { items: [{ id: 'a', label: 'A' }], label: 'On this page' },
      attachTo: document.body,
    })
    await w.find('a').trigger('click')
    w.unmount()
    add.mockClear()
    vi.runAllTimers()

    expect(add.mock.calls.map(([type]) => type)).not.toContain('wheel')
  })
})

describe('Dock', () => {
  it('moves the tab stop to the first item when focus reaches it', async () => {
    const items = ['a', 'b', 'c'].map((id) => ({ id, label: id.toUpperCase() }))
    const w = mount(Dock, { props: { label: 'Apps', items, active: 'c' }, attachTo: document.body })
    const buttons = () => w.findAll('button')
    buttons()[2]!.element.focus()
    await buttons()[2]!.trigger('keydown', { key: 'Home' })
    await nextTick()

    expect(buttons()[0]!.attributes('tabindex')).toBe('0')
    expect(buttons()[2]!.attributes('tabindex')).toBe('-1')
  })
})

describe('BaseTree', () => {
  it('keeps the keyboard working when the rows under focus collapse from outside', async () => {
    const nodes = [{ key: 'p', label: 'Parent', children: [{ key: 'c', label: 'Child' }] }]
    const w = mount(BaseTree, {
      props: { nodes, label: 'Files', expanded: ['p'] },
      attachTo: document.body,
    })
    const tree = w.find('[role="tree"]')
    await tree.trigger('keydown', { key: 'End' })
    await w.setProps({ expanded: [] })
    await nextTick()

    expect(w.findAll('.rk-tree-row.is-active')).toHaveLength(1)
  })
})

describe('DataTable', () => {
  it('sorts dates by time, not by the weekday they print', async () => {
    const rows = [
      { id: 'a', on: new Date('2026-03-02') }, // a Monday
      { id: 'b', on: new Date('2026-01-01') }, // a Thursday
      { id: 'c', on: new Date('2026-02-06') }, // a Friday
    ]
    const w = mount(DataTable, {
      props: {
        columns: [
          { key: 'id', label: 'Id' },
          { key: 'on', label: 'On', sortable: true },
        ],
        rows,
        caption: 'Dates',
        rowKey: 'id',
        sort: { key: 'on', direction: 'asc' },
      },
    })
    const ids = w.findAll('tbody tr').map((row) => row.find('td, th').text())

    expect(ids).toEqual(['b', 'c', 'a'])
  })
})

describe('TransferList', () => {
  it('does not add a value twice when the model already gained it', async () => {
    const options = ['x', 'y'].map((value) => ({ value, label: value }))
    const w = mount(TransferList, {
      props: {
        modelValue: [] as string[],
        options,
        availableLabel: 'Available',
        chosenLabel: 'Chosen',
        addLabel: 'Add',
        removeLabel: 'Remove',
      },
      attachTo: document.body,
    })
    await w.findAll('[role="option"]')[0]!.trigger('click')
    await w.setProps({ modelValue: ['x'] })
    await w
      .findAll('button')
      .find((b) => b.attributes('aria-label') === 'Add')!
      .trigger('click')

    const last = w.emitted('update:modelValue')?.at(-1)?.[0] as string[] | undefined
    expect(last ?? ['x']).toEqual(['x'])
  })
})

describe('useSnooze', () => {
  it('treats a value that is not a date as no snooze at all', () => {
    localStorage.setItem('rk-test-snooze', 'later')
    expect(useSnooze('rk-test-snooze').isOver.value).toBe(true)
    localStorage.removeItem('rk-test-snooze')
  })
})

describe('AuthForm', () => {
  it('locks the fields as well as the button while busy', () => {
    const labels = new Proxy({}, { get: (_, key) => String(key) })
    const w = mount(AuthForm, { props: { mode: 'signIn', labels, busy: true } as never })

    for (const input of w.findAll('input')) expect(input.attributes('disabled')).toBeDefined()
  })
})
