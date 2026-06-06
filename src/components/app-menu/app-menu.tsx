import type { EventEmitter } from '@stencil/core';
import { Component, Event, Prop, Watch, h } from '@stencil/core';

interface NavLink {
  label: string
  href: string
}

/**
 * app-menu
 *
 * Mobile slide-in navigation menu.
 * Controlled by the isOpen prop — does not manage its own open state.
 *
 * @fires menuClosed — emitted when the user closes the menu via the overlay or close button
 */
@Component({
  tag: 'app-menu',
  styleUrl: 'app-menu.css',
  shadow: true,
})
export class AppMenu {
  /** Whether the menu is visible. */
  @Prop() isOpen: boolean = false

  /** Navigation links to render. */
  @Prop() links: NavLink[] = []

  /** Emitted when the user requests the menu to close. */
  @Event() menuClosed!: EventEmitter<void>

  @Watch('isOpen')
  handleIsOpenChange(isOpen: boolean) {
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }

  private handleClose = () => {
    this.menuClosed.emit()
  }

  render() {
    return (
      <div class={`menu ${this.isOpen ? 'menu--open' : ''}`} aria-hidden={(!this.isOpen).toString()}>
        {/* Overlay */}
        <div
          class="menu__overlay"
          onClick={this.handleClose}
          aria-label="Close menu"
        />

        {/* Drawer */}
        <nav class="menu__drawer" aria-label="Mobile navigation">
          <ul class="menu__list">
            {this.links.map(link => (
              <li key={link.href} class="menu__item">
                <a
                  href={link.href}
                  class="menu__link"
                  onClick={this.handleClose}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    )
  }
}
