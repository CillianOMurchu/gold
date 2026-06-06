import type { EventEmitter } from '@stencil/core';
import { Component, Event, State, h } from '@stencil/core';

/**
 * app-navbar
 *
 * Top navigation bar. Mobile-first.
 * Renders logo and hamburger toggle on mobile,
 * full nav links on desktop (≥768px).
 *
 * @fires menuToggled — emitted when the hamburger is pressed, with the new open state
 */
@Component({
  tag: 'app-navbar',
  styleUrl: 'app-navbar.css',
  shadow: true,
})
export class AppNavbar {
  /** Whether the mobile menu is currently open. */
  @State() isMenuOpen: boolean = false

  /** Emitted when the mobile menu toggle is pressed. Payload is the new open state. */
@Event() menuToggled!: EventEmitter<boolean>

  private handleMenuToggle = () => {
    this.isMenuOpen = !this.isMenuOpen
    this.menuToggled.emit(this.isMenuOpen)
  }

  private navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
  ]

  render() {
    return (
      <header class="navbar">
        <div class="navbar__inner">
          <a href="/" class="navbar__logo" aria-label="Home">
            <span class="navbar__logo-text">Studio</span>
          </a>

          {/* Mobile hamburger */}
          <button
            class={`navbar__hamburger ${this.isMenuOpen ? 'navbar__hamburger--open' : ''}`}
            aria-label={this.isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={this.isMenuOpen.toString()}
            aria-controls="mobile-menu"
            onClick={this.handleMenuToggle}
          >
            <span class="navbar__hamburger-bar" />
            <span class="navbar__hamburger-bar" />
            <span class="navbar__hamburger-bar" />
          </button>

          {/* Desktop nav */}
          <nav class="navbar__nav" aria-label="Main navigation">
            <ul class="navbar__nav-list">
              {this.navLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} class="navbar__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Mobile menu */}
        <app-menu
          id="mobile-menu"
          isOpen={this.isMenuOpen}
          links={this.navLinks}
          onMenuClosed={() => {
            this.isMenuOpen = false
          }}
        />
      </header>
    )
  }
}
