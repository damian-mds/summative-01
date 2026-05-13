import { defineConfig } from 'slidev'
import defaultTheme from '@slidev/theme-default'

export default defineConfig({
  theme: defaultTheme,
  themeConfig: {
    primary: '#c2703f',
    fonts: {
      sans: 'Inter',
      mono: 'Fira Code',
    },
  },
  slidev: {
    slides: 'slides.md',
  },
})
