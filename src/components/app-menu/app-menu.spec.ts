import { newSpecPage } from '@stencil/core/testing'

import { AppMenu } from './app-menu'

const defaultLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
]

describe('app-menu', () => {
  describe('isOpen prop', () => {
    it('is closed by default', async () => {
      const page = await newSpecPage({
        components: [AppMenu],
        html: `<app-menu></app-menu>`,
      })
      expect(page.rootInstance.isOpen).toBe(false)
    })

    it('applies menu--open class when isOpen is true', async () => {
      const page = await newSpecPage({
        components: [AppMenu],
        html: `<app-menu></app-menu>`,
      })
      page.rootInstance.isOpen = true
      await page.waitForChanges()
      const menu = page.root!.shadowRoot!.querySelector('.menu')!
      expect(menu.classList.contains('menu--open')).toBe(true)
    })

    it('sets aria-hidden to false when open', async () => {
      const page = await newSpecPage({
        components: [AppMenu],
        html: `<app-menu></app-menu>`,
      })
      page.rootInstance.isOpen = true
      await page.waitForChanges()
      const menu = page.root!.shadowRoot!.querySelector('.menu')!
      expect(menu.getAttribute('aria-hidden')).toBe('false')
    })

    it('sets aria-hidden to true when closed', async () => {
      const page = await newSpecPage({
        components: [AppMenu],
        html: `<app-menu></app-menu>`,
      })
      const menu = page.root!.shadowRoot!.querySelector('.menu')!
      expect(menu.getAttribute('aria-hidden')).toBe('true')
    })
  })

  describe('links prop', () => {
    it('renders a link for each item', async () => {
      const page = await newSpecPage({
        components: [AppMenu],
        html: `<app-menu></app-menu>`,
      })
      page.rootInstance.links = defaultLinks
      await page.waitForChanges()
      const links = page.root!.shadowRoot!.querySelectorAll('.menu__link')
      expect(links.length).toBe(2)
    })

    it('renders correct href for each link', async () => {
      const page = await newSpecPage({
        components: [AppMenu],
        html: `<app-menu></app-menu>`,
      })
      page.rootInstance.links = defaultLinks
      await page.waitForChanges()
      const links = page.root!.shadowRoot!.querySelectorAll('.menu__link')
      expect(links[0].getAttribute('href')).toBe('/')
      expect(links[1].getAttribute('href')).toBe('/about')
    })
  })

  describe('handleClose', () => {
    it('emits menuClosed when overlay is clicked', async () => {
      const page = await newSpecPage({
        components: [AppMenu],
        html: `<app-menu></app-menu>`,
      })
      const spy = jest.fn() as jest.Mock
      page.root!.addEventListener('menuClosed', spy)
      page.rootInstance.handleClose()
      await page.waitForChanges()
      expect(spy).toHaveBeenCalledTimes(1)
    })
  })
})
