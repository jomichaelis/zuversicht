<template>
  <div class="home">
    <v-layout row wrap justify-center class="mt-5">
      <h1 class="heading" style="color: #6B3689">{{ pageTitle }}</h1>
    </v-layout>

    <v-container>
      <v-layout row wrap>
        <v-flex xs12 sm6 md4 v-for="post in posts" :key="post.id">
          <v-card class="ma-3" max-width="400">
            <v-img class="white--text align-end" :src="post.imageLink['720']" />
            <v-card-title class="posttitle">{{ post.title }}</v-card-title>
            <v-card-subtitle v-if="post.showName" class="pb-0">von {{ post.user }}</v-card-subtitle>
            <v-card-subtitle v-else class="pb-0">von Unbekannt</v-card-subtitle>
            <v-card-text class="text--primary">
              <div class="primary--text">{{ post.location }}</div>
              <div>{{ post.description }}</div>
            </v-card-text>
          </v-card>
        </v-flex>
      </v-layout>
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
