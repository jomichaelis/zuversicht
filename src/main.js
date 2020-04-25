import Vue from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'
import VueMasonry from 'vue-masonry-css'
import VueCookies from 'vue-cookies'

Vue.config.productionTip = false

Vue.use(VueMasonry)
Vue.use(VueCookies)

Vue.$cookies.config('14d')

new Vue({
  router,
  store,
  vuetify,
  created () {
    this.$store.dispatch('loadPosts')
    console.log(this.$cookies.get('zuversicht'))
    this.$store.commit('setLoadedVotes', parseInt(this.$cookies.get('zuversicht')))
  },
  render: h => h(App)
}).$mount('#app')
