<template>
  <div class="home">
    <v-layout row wrap justify-center class="mt-5">
      <h1 class="heading" style="color: #6B3689">{{ pageTitle }}</h1>
    </v-layout>

    <v-container>
      <v-layout row>
        <v-flex sm12 md6 offset-md3>
          <v-alert border="left" color="#6B3689" dark class="ma-5">
            <v-card-title>Abstimmung</v-card-title>
            <v-card-text>
              Wir möchten uns bei allen Teilnehmenden ganz herzlich bedanken und gehen jetzt in die Abstimmungsrunde.
              <br>Bis zum 10. Mai 2020 dürfen Sie gerne drei Stimmen an Ihre Favoriten-Bilder verteilen.
              <br>Welche Bilder strahlen für Sie am meisten Zuversicht und Hoffnung aus?
            </v-card-text>
          </v-alert>

          <v-alert outlined type="success" text class="ma-5" v-if="voted">
            Sie haben bereits an der Abstimmung teilgenommen. Vielen Dank!
          </v-alert>
        </v-flex>
      </v-layout>
    </v-container>

    <masonry
      :cols="{default: 4, 1000: 3, 850: 2, 600: 1}"
      :gutter="{default: '0px'}"
      >
      <card v-for="post in posts" :key="post.id" :post="post"/>
    </masonry>

    <v-container v-if="posts.length === 0">
      <v-row justify="center">
        <v-progress-circular
          indeterminate
          color="primary"
          class="mt-5"
        ></v-progress-circular>
      </v-row>
    </v-container>

    <v-snackbar v-model="showSnackbar" bottom color="success">
      Danke! Sie haben nun drei Stimmen verteilt.
    </v-snackbar>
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
      pageTitle: 'Galerie',
      showDialog: true
    }
  },
  computed: {
    posts () {
      return this.$store.getters.getPosts
    },
    voted () {
      return this.$store.getters.votes === 3
    },
    showSnackbar () {
      return this.$store.getters.showSnackbar
    }
  }
}
</script>

<style>
.v-card__text, .v-card__title {
  word-break: normal !important;
}
</style>
