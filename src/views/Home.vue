<template>
  <div class="home">
    <v-layout row wrap justify-center class="mt-5">
      <h1 class="heading" style="color: #6B3689">{{ pageTitle }}</h1>
    </v-layout>

    <v-container>
      <masonry
        :cols="{default: 3, 850: 2, 600: 1}"
        :gutter="{default: '0px'}"
        >
        <card v-for="post in posts" :key="post.id" :post="post"/>
      </masonry>
    </v-container>

    <v-container v-if="posts.length === 0">
      <v-row justify="center">
        <v-progress-circular
          indeterminate
          color="primary"
          class="mt-5"
        ></v-progress-circular>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'Home',
  components: {
    Card: () => import('@/components/Card')
  },
  data () {
    return {
      pageTitle: 'Galerie'
    }
  },
  computed: {
    posts () {
      return this.$store.getters.getPosts
    }
  }
}
</script>

<style>
.v-card__text, .v-card__title {
  word-break: normal !important;
}
</style>
