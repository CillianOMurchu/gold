import { Config } from '@stencil/core'

export const config: Config = {
  namespace: 'stencil-app',
  outputTargets: [
    {
      type: 'www',
      serviceWorker: null,
      baseUrl: 'http://localhost:3333',
    },
  ],
  globalStyle: 'src/styles/global.css',
  devServer: {
    port: 3333,
    openBrowser: false,
  },
  testing: {
    browserHeadless: 'new',
  },
}
