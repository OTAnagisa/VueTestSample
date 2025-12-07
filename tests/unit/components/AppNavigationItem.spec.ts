import { describe, it, expect } from 'vitest'
import { fireEvent } from '@testing-library/vue'
import AppNavigationItem from '@/components/navigation/AppNavigationItem.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('AppNavigationItem', () => {
  it('renders child items when group expanded', async () => {
    const { getByText } = renderWithPlugins(AppNavigationItem, {
      props: {
        item: {
          title: '親メニュー',
          icon: 'mdi-folder',
          children: [{ title: '子メニュー', to: { name: 'child' } }],
        },
      },
      routes: [{ path: '/child', name: 'child', component: { template: '<div />' } }],
    })

    await fireEvent.click(getByText('親メニュー'))
    expect(getByText('子メニュー')).toBeInTheDocument()
  })
})



