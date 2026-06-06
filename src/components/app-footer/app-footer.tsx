import { Component, Prop, h } from '@stencil/core'

/**
 * app-footer
 *
 * Site footer. Renders navigation links and copyright notice.
 */
@Component({
  tag: 'app-footer',
  styleUrl: 'app-footer.css',
  shadow: true,
})
export class AppFooter {
  /** The name displayed in the copyright notice. Defaults to 'Studio'. */
  @Prop() brandName: string = 'Studio'

  private currentYear = new Date().getFullYear()

  private footerLinks = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Contact', href: '/contact' },
  ]

  render() {
    return (
      <footer class="footer">
        <div class="footer__inner">
          <span class="footer__brand">{this.brandName}</span>

          <nav class="footer__nav" aria-label="Footer navigation">
            <ul class="footer__nav-list">
              {this.footerLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} class="footer__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <small class="footer__copy">
            &copy; {this.currentYear} {this.brandName}. All rights reserved.
          </small>
        </div>
      </footer>
    )
  }
}
