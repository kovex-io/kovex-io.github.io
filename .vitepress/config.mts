import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Kovex',
  description: 'Kovex is a Node backend framework: pleasant to develop with, light, and it does its work at build time where it can.',
  cleanUrls: true,
  head: [
    ['meta', { name: 'description', content: 'Kovex is a Node backend framework: routes and schemas checked at build time, a live dev loop, and plain docs.' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Kovex' }],
    ['meta', { property: 'og:title', content: 'Kovex: a Node backend framework' }],
    ['meta', { property: 'og:description', content: 'Routes and schemas checked at build time, a live dev loop, pre-alpha 0.1.1 on npm.' }],
    ['meta', { property: 'og:url', content: 'https://kovex-io.github.io/' }],
    ['meta', { property: 'og:image', content: 'https://kovex-io.github.io/og.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  srcExclude: ['README.md', 'docs/superpowers/**'],
  lastUpdated: false,
  themeConfig: {
    nav: [
      { text: 'Getting started', link: '/docs/getting-started' },
      { text: 'Concepts', link: '/docs/concepts' },
      { text: 'Plugins', link: '/docs/plugins' },
      { text: 'Starter', link: '/docs/starter' },
      { text: 'Benchmarks', link: '/docs/benchmarks' }
    ],
    sidebar: [
      {
        text: 'Start',
        items: [
          { text: 'Why Kovex', link: '/docs/why' },
          { text: 'Getting started', link: '/docs/getting-started' },
          { text: 'Install', link: '/docs/install' },
          { text: 'Starter app', link: '/docs/starter' },
          { text: 'Concepts', link: '/docs/concepts' }
        ]
      },
      {
        text: 'Modules',
        items: [
          { text: 'Core: the app', link: '/docs/core' },
          { text: 'Build: the kovex command', link: '/docs/build' },
          { text: 'Plugins', link: '/docs/plugins' }
        ]
      },
      {
        text: 'Operate',
        items: [
          { text: 'Testing', link: '/docs/testing' },
          { text: 'Deployment', link: '/docs/deployment' },
          { text: 'Benchmarks', link: '/docs/benchmarks' }
        ]
      }
    ],
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/kovex-io/kovex' }],
    outline: { level: [2, 3] },
    footer: {
      message: 'Pre-alpha. Kovex 0.1.0 is on npm.',
      copyright: 'Kovex contributors'
    }
  }
})
