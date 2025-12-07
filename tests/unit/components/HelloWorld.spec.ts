import { describe, it, expect } from 'vitest'
import HelloWorld from '@/components/HelloWorld.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('HelloWorld', () => {
  it('displays Vuetify welcome message', () => {
    const { getByText } = renderWithPlugins(HelloWorld)
    expect(getByText('Vuetify')).toBeInTheDocument()
    expect(getByText('Documentation')).toBeInTheDocument()
  })
})



