import { describe, it, expect } from 'vitest'
import NotFoundPage from '@/modules/system/views/NotFoundPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('NotFoundPage', () => {
  it('renders not found message', () => {
    const { getByText } = renderWithPlugins(NotFoundPage)
    expect(getByText('ページが見つかりません')).toBeInTheDocument()
  })
})



