import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import BuildOutput from './components/BuildOutput.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BuildOutput', BuildOutput)
  }
} satisfies Theme
