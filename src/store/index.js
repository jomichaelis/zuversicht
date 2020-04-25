import Vue from 'vue'
import Vuex from 'vuex'
import * as firebase from 'firebase'

Vue.use(Vuex)

firebase.initializeApp({
  apiKey: 'AIzaSyCazss0S8al5bPtzbYjzOhIbOpdD_FOuRQ',
  authDomain: 'zuversicht.firebaseapp.com',
  databaseURL: 'https://zuversicht.firebaseio.com',
  projectId: 'zuversicht',
  storageBucket: 'zuversicht.appspot.com',
  messagingSenderId: '356398122421',
  appId: '1:356398122421:web:661b338ce7ecda61b645fc'
})

const firestore = firebase.firestore()
const increment = firebase.firestore.FieldValue.increment(1)

export default new Vuex.Store({
  state: {
    loading: false,
    posts: [],
    votes: 0,
    showSnackbar: false
  },
  mutations: {
    setLoading (state, payload) {
      state.loading = payload
    },
    setLoadedPosts (state, payload) {
      state.posts = payload
    },
    incrementVotes (state) {
      state.votes = state.votes + 1
    },
    setLoadedVotes (state, payload) {
      if (payload) {
        state.votes = payload
      }
    },
    toggleSnackbar (state) {
      state.showSnackbar = true
    }
  },
  actions: {
    uploadPost ({
      commit
    }, payload) {
      commit('setLoading', true)
      const post = {
        user: payload.user,
        title: payload.title,
        location: payload.location,
        description: payload.description,
        showName: payload.showName,
        instaPermission: payload.instaPermission,
        valid: false,
        date: firebase.firestore.Timestamp.now()
      }
      const name = post.date.toMillis().toString()
      firestore.collection('posts').doc(name).set(post)
        .then(() => {
          return firebase.storage().ref('posts/' + `${name}_${payload.image.name}`).put(payload.image)
        })
        .then(() => {
          firebase.storage().ref('posts/' + `${name}_${payload.image.name}`).getDownloadURL().then(function (downloadURL) {
            firestore.collection('posts').doc(name).set({
              imageLink: { full: downloadURL }
            }, { merge: true })
          })
        })
        .then(() => {
          commit('setLoading', false)
        })
    },
    loadPosts ({
      commit
    }) {
      firestore.collection('posts').where('valid', '==', true).get()
        .then(function (querySnapshot) {
          const posts = []
          querySnapshot.forEach(function (doc) {
            const obj = doc.data()
            posts.push({
              id: doc.id,
              title: obj.title,
              description: obj.description,
              location: obj.location,
              date: obj.date,
              user: obj.user,
              showName: obj.showName,
              imageLink: obj.imageLink
            })
          })
          commit('setLoadedPosts', posts)
        })
    },
    addVote ({
      commit
    }, payload) {
      commit('setLoading', true)
      const vote = {
        vote: payload.id,
        date: firebase.firestore.Timestamp.now()
      }
      console.log(vote)
      const name = vote.date.toMillis().toString()
      firestore.collection('votes').doc(name).set(vote)
        .then(() => {
          commit('setLoading', false)
        })
        .catch((error) => {
          console.error(error)
        })
      firestore.collection('posts').doc(payload.id).set(
        { votes: increment }, { merge: true }
      )
        .then(() => {
          commit('setLoading', false)
        })
        .catch((error) => {
          console.error(error)
        })
    }
  },
  getters: {
    getPosts (state) {
      return state.posts.reverse()
    },
    loading (state) {
      return state.loading
    },
    votes (state) {
      return state.votes
    },
    showSnackbar (state) {
      return state.showSnackbar
    }
  }
})
