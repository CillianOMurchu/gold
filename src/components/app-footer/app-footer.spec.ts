import { newSpecPage } from '@stencil/core/testing'

import { AppFooter } from './app-footer'

describe('app-footer', () => {
  describe('brandName prop', () => {
    it('defaults to Studio', async () => {
      const page = await newSpecPage({
        components: [AppFooter],
        html: `<app-footer></app-footer>`,
      })
      expect(page.rootInstance.brandName).toBe('Studio')
    })

    it('renders custom brandName', async () => {
      const page = await newSpecPage({
        components: [AppFooter],
        html: `<app-footer brand-name="Acme"></app-footer>`,
      })
      expect(page.rootInstance.brandName).toBe('Acme')
      const brand = page.root!.shadowRoot!.querySelector('.footer__brand')!
      expect(brand.textContent).toBe('Acme')
    })
  })

  describe('currentYear', () => {
    it('reflects the current year', async () => {
      const page = await newSpecPage({
        components: [AppFooter],
        html: `<app-footer></app-footer>`,
      })
      expect(page.rootInstance.currentYear).toBe(new Date().getFullYear())
    })
  })

  describe('render', () => {
    it('renders footer nav links', async () => {
      const page = await newSpecPage({
        components: [AppFooter],
        html: `<app-footer></app-footer>`,
      })
      const links = page.root!.shadowRoot!.querySelectorAll('.footer__nav-link')
      expect(links.length).toBe(3)
    })

    it('renders copyright with brand name and year', async () => {
      const page = await newSpecPage({
        components: [AppFooter],
        html: `<app-footer brand-name="Acme"></app-footer>`,
      })
      const copy = page.root!.shadowRoot!.querySelector('.footer__copy')!
      expect(copy.textContent).toContain('Acme')
      expect(copy.textContent).toContain(String(new Date().getFullYear()))
    })
  })
})
