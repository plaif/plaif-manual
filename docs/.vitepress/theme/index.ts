import { h } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ManualImage from './ManualImage.vue'
import StudioMark from './StudioMark.vue'
import VersionPicker from './VersionPicker.vue'
import 'pretendard/dist/web/variable/pretendardvariable.css'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout() {
    const { theme } = useData()
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-before': () => h(VersionPicker),
      'sidebar-nav-before': () => h('div', { class: 'studio-version' }, [
        h(StudioMark),
        h('div', [
          h('strong', 'PLAiF Studio'),
          h('span', 'v' + theme.value.studioVersion)
        ])
      ])
    })
  },
  enhanceApp({app}) {
    app.component('ManualImage', ManualImage)
  }
} satisfies Theme
