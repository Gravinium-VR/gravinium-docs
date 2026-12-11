import type { DefaultTheme } from 'vitepress'

export const projectsSidebar: DefaultTheme.SidebarItem[] = [
  {
    text: 'Projects',
    items: [
      { text: 'Overview', link: '/projects/' },
      { text: 'Jilwer', link: '/projects/jilwer' },
      { text: 'Gravinium UnifiedRayTracing', link: '/projects/gurt' },
    ]
  }
]
