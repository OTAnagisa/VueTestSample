import { describe, it, expect } from 'vitest'
import SearchResultList from '@/modules/search/views/components/SearchResultList.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('SearchResultList', () => {
  it('shows empty message when no results', () => {
    const { getByText } = renderWithPlugins(SearchResultList, {
      props: {
        title: '検索結果',
        items: [],
      },
    })

    expect(getByText('該当するデータがありませんでした。条件を変更して再検索してください。')).toBeInTheDocument()
  })

  it('renders result items', () => {
    const { getByText } = renderWithPlugins(SearchResultList, {
      props: {
        title: '検索結果',
        items: [
          {
            id: '1',
            title: 'テスト結果',
            description: '説明',
            to: { name: 'dashboard' },
            meta: 'meta',
          },
        ],
      },
      routes: [{ path: '/', name: 'dashboard', component: { template: '<div />' } }],
    })

    expect(getByText('テスト結果')).toBeInTheDocument()
  })
})



