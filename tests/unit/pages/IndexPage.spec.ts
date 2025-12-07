import { describe, it, expect } from 'vitest'
import IndexPage from '@/pages/index.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('Index Page', () => {
  it('renders hello world component', () => {
    const { getByText } = renderWithPlugins(IndexPage)
    expect(getByText('Vuetify')).toBeInTheDocument()
  })
})



