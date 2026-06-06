import { newSpecPage } from '@stencil/core/testing'

import { AppNavbar } from './app-navbar'

describe('app-navbar', () => {
  describe('initial state', () => {
    it('renders with menu closed by default', async () => {
      const page = await newSpecPage({
        components: [AppNavbar],
        html: `<app-navbar></app-navbar>`,
      })
      expect(page.rootInstance.isMenuOpen).toBe(false)
    })

    it('hamburger has correct aria-expanded when closed', async () => {
      const page = await newSpecPage({
        components: [AppNavbar],
        html: `<app-navbar></app-navbar>`,
      })
      const btn = page.root!.shadowRoot!.querySelector('.navbar__hamburger')!
      expect(btn.getAttribute('aria-expanded')).toBe('false')
    })
  })

  describe('handleMenuToggle', () => {
    it('toggles isMenuOpen from false to true', async () => {
      const page = await newSpecPage({
        components: [AppNavbar],
        html: `<app-navbar></app-navbar>`,
      })
      page.rootInstance.handleMenuToggle()
      await page.waitForChanges()
      expect(page.rootInstance.isMenuOpen).toBe(true)
    })

    it('toggles isMenuOpen from true back to false', async () => {
      const page = await newSpecPage({
        components: [AppNavbar],
        html: `<app-navbar></app-navbar>`,
      })
      page.rootInstance.handleMenuToggle()
      await page.waitForChanges()
      page.rootInstance.handleMenuToggle()
      await page.waitForChanges()
      expect(page.rootInstance.isMenuOpen).toBe(false)
    })

    it('emits menuToggled with new open state', async () => {
      const page = await newSpecPage({
        components: [AppNavbar],
        html: `<app-navbar></app-navbar>`,
      })
      const spy = jest.fn() as jest.Mock
      page.root!.addEventListener('menuToggled', spy)
      page.rootInstance.handleMenuToggle()
      await page.waitForChanges()
      expect(spy).toHaveBeenCalledTimes(1)
      expect(spy.mock.calls[0][0].detail).toBe(true)
    })

    it('updates aria-expanded on hamburger button', async () => {
      const page = await newSpecPage({
        components: [AppNavbar],
        html: `<app-navbar></app-navbar>`,
      })
      page.rootInstance.handleMenuToggle()
      await page.waitForChanges()
      const btn = page.root!.shadowRoot!.querySelector('.navbar__hamburger')!
      expect(btn.getAttribute('aria-expanded')).toBe('true')
    })
  })
})
