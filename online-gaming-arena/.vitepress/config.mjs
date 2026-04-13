// Basic VitePress config for the site
// Includes title, description, navigation, sidebar, social links, and footer
import { defineConfig } from 'vitepress'


export default defineConfig({
  title: 'Online Gaming Arena',
  description: 'A student-made static site about online gaming, esports, streaming, and multiplayer communities.',

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Multiplayer Games', link: '/guides/multiplayer-games' },
      { text: 'Esports Basics', link: '/guides/esports-basics' },
      { text: 'Streaming Culture', link: '/guides/streaming-culture' },
      { text: 'Beginner Tips', link: '/resources/beginner-tips' },
      { text: 'Contact', link: '/contact' }
    ],

    sidebar: [
      {
        text: 'Gaming Guides',
        items: [
          { text: 'Multiplayer Games', link: '/guides/multiplayer-games' },
          { text: 'Esports Basics', link: '/guides/esports-basics' },
          { text: 'Streaming Culture', link: '/guides/streaming-culture' }
        ]
      },
      {
        text: 'Resources',
        items: [
          { text: 'Beginner Tips', link: '/resources/beginner-tips' },
          { text: 'Contact', link: '/contact' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Antoniofdo' }
    ],

    footer: {
      message: 'Built as a VitePress static site project.',
      copyright: '© 2026 Online Gaming Arena'
    }
  }
})