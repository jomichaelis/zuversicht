import Vue from 'vue'
import Vuex from 'vuex'
import posts from '@/data/posts.json'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    posts
  },
  getters: {
    getPosts (state) {
      return state.posts
    }
  }
})
