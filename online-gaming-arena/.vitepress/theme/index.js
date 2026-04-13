// Extend VitePress default theme with custom components and styles
import DefaultTheme from 'vitepress/theme'
import './style.css'


import HomeLayout from '../components/HomeLayout.vue'
import GuideLayout from '../components/GuideLayout.vue'
import FeatureCard from '../components/FeatureCard.vue'

// Custom theme export
// Registers custom Vue components globally for use in MD pages (e.g. <HomeLayout />)
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeLayout', HomeLayout)
    app.component('GuideLayout', GuideLayout)
    app.component('FeatureCard', FeatureCard)
  }
}

