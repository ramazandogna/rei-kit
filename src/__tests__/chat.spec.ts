// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'

import ChatMessage from '../components/ChatMessage.vue'
import ChatThread from '../components/ChatThread.vue'
import PromptInput from '../components/PromptInput.vue'

afterEach(() => vi.unstubAllGlobals())

describe('ChatMessage', () => {
  it('is an article named for its sender', () => {
    expect(mount(ChatMessage, { props: { from: 'user' } }).attributes('aria-label')).toBe('user')
    expect(
      mount(ChatMessage, { props: { from: 'assistant', name: 'Rei' } }).attributes('aria-label'),
    ).toBe('Rei')
    expect(mount(ChatMessage, { props: { from: 'user' } }).element.tagName).toBe('ARTICLE')
  })

  it('renders its content and the sender as a class', () => {
    const wrapper = mount(ChatMessage, { props: { from: 'user' }, slots: { default: 'Hi' } })

    expect(wrapper.text()).toContain('Hi')
    expect(wrapper.classes()).toContain('cm--user')
  })

  it('shows an avatar only for the assistant', () => {
    expect(
      mount(ChatMessage, { props: { from: 'assistant' } })
        .find('.cm-avatar')
        .exists(),
    ).toBe(true)
    expect(
      mount(ChatMessage, { props: { from: 'user' } })
        .find('.cm-avatar')
        .exists(),
    ).toBe(false)
    expect(
      mount(ChatMessage, { props: { from: 'system' } })
        .find('.cm-avatar')
        .exists(),
    ).toBe(false)
  })

  it('is busy while streaming and shows a hidden caret', () => {
    const idle = mount(ChatMessage, { props: { from: 'assistant' } })
    const live = mount(ChatMessage, { props: { from: 'assistant', streaming: true } })

    expect(idle.attributes('aria-busy')).toBe('false')
    expect(idle.find('.cm-caret').exists()).toBe(false)
    expect(live.attributes('aria-busy')).toBe('true')
    expect(live.find('.cm-caret').attributes('aria-hidden')).toBe('true')
  })

  it('formats a time, and falls back to the text for one that is not a date', () => {
    const when = mount(ChatMessage, {
      props: { from: 'user', time: new Date('2026-01-01T10:00:00Z') },
    })
    const odd = mount(ChatMessage, { props: { from: 'user', time: 'yesterday' } })

    expect(when.find('time').text()).not.toBe('')
    expect(when.find('time').text()).not.toBe('Invalid Date')
    expect(odd.find('time').text()).toBe('yesterday')
    expect(
      mount(ChatMessage, { props: { from: 'user' } })
        .find('time')
        .exists(),
    ).toBe(false)
  })

  it('names a failed send with the given label', () => {
    const wrapper = mount(ChatMessage, {
      props: { from: 'user', status: 'error', errorLabel: 'Hata' },
    })

    expect(wrapper.text()).toContain('Hata')
    expect(mount(ChatMessage, { props: { from: 'user', status: 'sent' } }).text()).not.toContain(
      'Not sent',
    )
  })

  it('renders actions and meta slots', () => {
    const wrapper = mount(ChatMessage, {
      props: { from: 'assistant' },
      slots: { actions: '<button class="a">Copy</button>', meta: '<i class="m" />' },
    })

    expect(wrapper.find('.cm-actions .a').exists()).toBe(true)
    expect(wrapper.find('.m').exists()).toBe(true)
  })
})

describe('ChatThread', () => {
  const scrollMetrics = (el: HTMLElement, m: { scrollHeight: number; clientHeight: number }) => {
    Object.defineProperty(el, 'scrollHeight', { value: m.scrollHeight, configurable: true })
    Object.defineProperty(el, 'clientHeight', { value: m.clientHeight, configurable: true })
  }

  it('is a polite, named, focusable log', () => {
    const log = mount(ChatThread, { props: { label: 'Conversation' } }).find('[role="log"]')

    expect(log.attributes('aria-label')).toBe('Conversation')
    expect(log.attributes('aria-live')).toBe('polite')
    expect(log.attributes('aria-relevant')).toBe('additions')
    expect(log.attributes('tabindex')).toBe('0')
  })

  it('shows the empty label only without messages', () => {
    const empty = mount(ChatThread, { props: { label: 'C', emptyLabel: 'Nothing yet' } })
    const full = mount(ChatThread, {
      props: { label: 'C', emptyLabel: 'Nothing yet' },
      slots: { default: () => h(ChatMessage, { from: 'user' }) },
    })

    expect(empty.text()).toContain('Nothing yet')
    expect(full.text()).not.toContain('Nothing yet')
    expect(
      mount(ChatThread, { props: { label: 'C' }, slots: { empty: '<b class="e" />' } })
        .find('.e')
        .exists(),
    ).toBe(true)
  })

  it('announces typing only while busy, and lets a slot replace the dots', () => {
    const idle = mount(ChatThread, { props: { label: 'C' } })
    const busy = mount(ChatThread, { props: { label: 'C', busy: true, typingLabel: 'Yazıyor' } })
    const custom = mount(ChatThread, {
      props: { label: 'C', busy: true },
      slots: { typing: '<em class="t" />' },
    })

    expect(idle.find('.ct-typing').exists()).toBe(false)
    expect(busy.find('[role="status"]').text()).toBe('Yazıyor')
    expect(busy.find('.ct-dots').attributes('aria-hidden')).toBe('true')
    expect(custom.find('.t').exists()).toBe(true)
    expect(custom.find('.ct-dots').exists()).toBe(false)
  })

  it('leaves a reader who scrolled up alone and offers a jump button', async () => {
    const wrapper = mount(ChatThread, {
      props: { label: 'C', jumpLabel: 'Latest' },
      slots: { default: () => h('p', 'one') },
      attachTo: document.body,
    })
    const log = wrapper.find('[role="log"]').element as HTMLElement
    scrollMetrics(log, { scrollHeight: 1000, clientHeight: 100 })
    log.scrollTop = 0
    await wrapper.find('[role="log"]').trigger('scroll')

    log.append(document.createElement('p'))
    await new Promise((r) => setTimeout(r))
    await nextTick()

    expect(log.scrollTop).toBe(0)
    const jump = wrapper.find('button.ct-jump')
    expect(jump.text()).toBe('Latest')

    await jump.trigger('click')
    expect(log.scrollTop).toBe(1000)
    expect(wrapper.find('button.ct-jump').exists()).toBe(false)
    wrapper.unmount()
  })

  it('follows new messages when already at the bottom', async () => {
    const wrapper = mount(ChatThread, { props: { label: 'C' }, attachTo: document.body })
    const log = wrapper.find('[role="log"]').element as HTMLElement
    scrollMetrics(log, { scrollHeight: 500, clientHeight: 100 })
    log.append(document.createElement('p'))
    await new Promise((r) => setTimeout(r))
    await nextTick()

    expect(log.scrollTop).toBe(500)
    expect(wrapper.find('.ct-jump').exists()).toBe(false)
    wrapper.unmount()
  })
})

describe('PromptInput', () => {
  const field = (w: ReturnType<typeof mount>) => w.find('textarea')

  it('ties the label to the field, hidden by default', () => {
    const wrapper = mount(PromptInput, { props: { label: 'Message' } })
    const label = wrapper.find('label')

    expect(label.text()).toBe('Message')
    expect(label.classes()).toContain('sr-only')
    expect(label.attributes('for')).toBe(field(wrapper).attributes('id'))
    expect(
      mount(PromptInput, { props: { label: 'M', labelHidden: false } })
        .find('label')
        .classes(),
    ).not.toContain('sr-only')
  })

  it('describes the field with the key hint, and the hint when given', () => {
    const wrapper = mount(PromptInput, {
      props: { label: 'M', hint: 'Be kind', keyHint: 'Enter sends' },
      attachTo: document.body,
    })
    const ids = field(wrapper).attributes('aria-describedby')!.split(' ')
    const text = ids.map((id) => document.getElementById(id)!.textContent)

    expect(text).toEqual(['Enter sends', 'Be kind'])
    wrapper.unmount()
    expect(
      mount(PromptInput, { props: { label: 'M' } })
        .find('textarea')
        .attributes('aria-describedby')!
        .split(' '),
    ).toHaveLength(1)
  })

  it('binds v-model', async () => {
    const wrapper = mount(PromptInput, {
      props: {
        label: 'M',
        modelValue: '',
        'onUpdate:modelValue': (v: string) => wrapper.setProps({ modelValue: v }),
      },
    })
    await field(wrapper).setValue('hello')

    expect(wrapper.props('modelValue')).toBe('hello')
  })

  it('sends trimmed text on Enter and clears the field', async () => {
    const wrapper = mount(PromptInput, {
      props: {
        label: 'M',
        modelValue: '  hi  ',
        'onUpdate:modelValue': (v: string) => wrapper.setProps({ modelValue: v }),
      },
    })
    await field(wrapper).trigger('keydown', { key: 'Enter' })

    expect(wrapper.emitted('submit')).toEqual([['hi']])
    expect(wrapper.props('modelValue')).toBe('')
  })

  it('adds a line on Shift+Enter and during composition', async () => {
    const wrapper = mount(PromptInput, { props: { label: 'M', modelValue: 'hi' } })
    await field(wrapper).trigger('keydown', { key: 'Enter', shiftKey: true })
    await field(wrapper).trigger('keydown', { key: 'Enter', isComposing: true })

    expect(wrapper.emitted('submit')).toBeUndefined()
  })

  it('cannot send whitespace, while busy, or while disabled', async () => {
    for (const props of [
      { modelValue: '   ' },
      { modelValue: 'x', busy: true },
      { modelValue: 'x', disabled: true },
    ]) {
      const wrapper = mount(PromptInput, { props: { label: 'M', ...props } })
      await field(wrapper).trigger('keydown', { key: 'Enter' })
      expect(wrapper.emitted('submit')).toBeUndefined()
    }
  })

  it('disables Send when empty and sends on click', async () => {
    const empty = mount(PromptInput, { props: { label: 'M', submitLabel: 'Gönder' } })
    expect(empty.find('button[aria-label="Gönder"]').attributes('disabled')).toBeDefined()

    const full = mount(PromptInput, { props: { label: 'M', modelValue: 'go' } })
    await full.find('button[aria-label="Send"]').trigger('click')
    expect(full.emitted('submit')).toEqual([['go']])
  })

  it('swaps Send for Stop while busy, and emits stop', async () => {
    const wrapper = mount(PromptInput, { props: { label: 'M', busy: true, stopLabel: 'Dur' } })

    expect(wrapper.find('button[aria-label="Send"]').exists()).toBe(false)
    await wrapper.find('button[aria-label="Dur"]').trigger('click')
    expect(wrapper.emitted('stop')).toHaveLength(1)
  })

  it('passes placeholder, maxlength and disabled through', () => {
    const area = field(
      mount(PromptInput, {
        props: { label: 'M', placeholder: 'Ask', maxLength: 50, disabled: true },
      }),
    )

    expect(area.attributes('placeholder')).toBe('Ask')
    expect(area.attributes('maxlength')).toBe('50')
    expect(area.attributes('disabled')).toBeDefined()
  })

  it('renders leading and actions slots', () => {
    const wrapper = mount(PromptInput, {
      props: { label: 'M' },
      slots: { leading: '<i class="l" />', actions: '<i class="a" />' },
    })

    expect(wrapper.find('.l').exists()).toBe(true)
    expect(wrapper.find('.a').exists()).toBe(true)
  })
})
