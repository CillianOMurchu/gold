import { newSpecPage } from '@stencil/core/testing'

import { AppRoot } from './app-root'

describe('app-root', () => {
  it('renders shell structure', async () => {
    const page = await newSpecPage({
      components: [AppRoot],
      html: `<app-root></app-root>`,
    })
    expect(page.root).toBeTruthy()
    expect(page.root!.shadowRoot!.querySelector('.shell')).toBeTruthy()
    expect(page.root!.shadowRoot!.querySelector('.main')).toBeTruthy()
  })
})
