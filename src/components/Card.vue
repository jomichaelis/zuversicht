<template>
  <v-card class="ma-5" style="margin-bottom: 40px !important;">
    <v-img class="white--text align-end" :src="post.imageLink['720']" />
    <v-card-title class="posttitle">{{ post.title }}</v-card-title>
    <v-card-subtitle v-if="post.showName" class="pb-0">von {{ post.user }}</v-card-subtitle>
    <v-card-subtitle v-else class="pb-0">von Unbekannt</v-card-subtitle>
    <v-card-text class="text--primary">
      <div class="primary--text">{{ post.location }}</div>
      <div>{{ post.description }}</div>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  name: 'Card',
  props: ['post']
}
</script>
