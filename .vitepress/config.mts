import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Kovex',
  description: 'Kovex is a Node backend framework: pleasant to develop with, light, and it does its work at build time where it can.',
  cleanUrls: true,
  srcExclude: ['README.md', 'docs/superpowers/**'],
  lastUpdated: false,
  themeConfig: {
    nav: [
      { text: 'Getting started', link: '/docs/getting-started' },
      { text: 'Concepts', link: '/docs/concepts' },
      { text: 'Plugins', link: '/docs/plugins' },
      { text: 'Benchmarks', link: '/docs/benchmarks' }
    ],
    sidebar: [
      {
        text: 'Start',
        items: [
          { text: 'Getting started', link: '/docs/getting-started' },
          { text: 'Install', link: '/docs/install' },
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
