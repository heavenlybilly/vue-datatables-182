import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { DataTable, DataTableColumn, Source, VueDatatables182 } from '../src'

const columns = () => [h(DataTableColumn, { field: 'name', title: 'Name' })]
const props = { rowKey: 'id', source: Source.LOCAL, items: [] }

describe('table messages', () => {
  it('uses English by default and isolates application locale settings', () => {
    const english = mount(DataTable, { props, slots: { default: columns } })
    const russian = mount(DataTable, {
      props,
      slots: { default: columns },
      global: { plugins: [[VueDatatables182, { locale: 'ru' }]] },
    })

    expect(english.find('.dt182-data-state').text()).toBe('No records.')
    expect(english.find('input').attributes('aria-label')).toBe('Search')
    expect(russian.find('.dt182-data-state').text()).toBe('Нет данных.')
    expect(russian.find('input').attributes('aria-label')).toBe('Поиск')
    english.unmount()
    russian.unmount()
  })

  it('lets a reactive table locale override the application locale', async () => {
    const wrapper = mount(DataTable, {
      props: { ...props, locale: 'en' },
      slots: { default: columns },
      global: { plugins: [[VueDatatables182, { locale: 'ru' }]] },
    })

    expect(wrapper.find('.dt182-data-state').text()).toBe('No records.')
    await wrapper.setProps({ locale: 'ru' })
    expect(wrapper.find('.dt182-data-state').text()).toBe('Нет данных.')
    wrapper.unmount()
  })

  it('passes the effective locale to layered message resolvers', async () => {
    const first = mount(DataTable, {
      props: {
        ...props,
        locale: 'en',
        messages: (locale) => ({ empty: `Local ${locale}`, retry: undefined }),
      },
      slots: { default: columns },
      global: {
        plugins: [
          [
            VueDatatables182,
            {
              locale: 'ru',
              messages: (locale: string) => ({
                empty: `Application ${locale}`,
                searchAriaLabel: `Search ${locale}`,
                pageDetails: ({ start, end }: { start: number; end: number }) => `${start}–${end}`,
              }),
            },
          ],
        ],
      },
    })
    expect(first.find('.dt182-data-state').text()).toBe('Local en')
    expect(first.find('input').attributes('aria-label')).toBe('Search en')
    expect(first.find('.dt182-page-details').text()).toBe('0–0')
    await first.setProps({ locale: 'de' })
    expect(first.find('.dt182-data-state').text()).toBe('Local de')
    expect(first.find('input').attributes('aria-label')).toBe('Search de')
    first.unmount()
  })

  it('falls back to English for an unknown locale', () => {
    const wrapper = mount(DataTable, {
      props: { ...props, locale: 'de' },
      slots: { default: columns },
    })

    expect(wrapper.find('.dt182-data-state').text()).toBe('No records.')
    expect(wrapper.find('input').attributes('aria-label')).toBe('Search')
    wrapper.unmount()
  })

  it('reports zero-to-zero after removing the last page', async () => {
    const wrapper = mount(DataTable, {
      props: {
        ...props,
        items: [{ id: 1 }, { id: 2 }],
        defaultPage: 2,
        defaultRowsPerPageCount: 1,
      },
      slots: { default: columns },
    })
    await wrapper.setProps({ items: [] })
    expect(wrapper.find('.dt182-page-details').text()).toBe('0–0 of 0')
    wrapper.unmount()
  })
})
