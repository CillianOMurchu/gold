import { Component, h } from '@stencil/core'

/**
 * app-root
 *
 * Application shell. Mounts the router and renders
 * persistent layout (navbar, footer) around page content.
 */
@Component({
  tag: 'app-root',
  styleUrl: 'app-root.css',
  shadow: true,
})
export class AppRoot {
  render() {
    return (
      <div class="shell">
        <app-navbar />
        <main class="main">
          <stencil-router>
            <stencil-route-switch scrollTopOffset={0}>
              <stencil-route url="/" component="page-home" exact={true} />
            </stencil-route-switch>
          </stencil-router>
        </main>
        <app-footer />
      </div>
    )
  }
}
