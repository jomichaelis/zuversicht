<template>
  <v-app style="background-color: #EFEAF4">
    <v-navigation-drawer v-model="sidebar" app>
      <v-list>
        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :to="item.path">
           <v-list-item-icon>
            <v-icon v-text="item.icon"></v-icon>
          </v-list-item-icon>
          <v-list-item-content>{{ item.title }}</v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app class="primary" dark>
      <span class="hidden-sm-and-up">
        <v-app-bar-nav-icon @click="sidebar = !sidebar">
        </v-app-bar-nav-icon>
      </span>
      <v-img
        class="mx-2"
        src="@/assets/z_white_logo.png"
        max-height="35"
        max-width="35"
        contain
      ></v-img>
      <v-toolbar-title>
        <router-link to="/" tag="span" style="cursor: pointer">
          {{ appTitle }}
        </router-link>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn
        class="hidden-xs-only mx-3"
        outlined
        v-for="item in menuItems"
        :key="item.title"
        :to="item.path">
        <v-icon left dark>{{ item.icon }}</v-icon>
        {{ item.title }}
      </v-btn>
    </v-app-bar>

    <v-content class="mx-4 mb-4">
      <router-view></router-view>
    </v-content>

  </v-app>
</template>

<script>
export default {
  name: 'App',
  data () {
    return {
      appTitle: 'Zuversicht',
      sidebar: false,
      menuItems: [
        { title: 'Galerie', path: '/', icon: 'home' },
        { title: 'Beitragen', path: '/upload', icon: 'add_photo_alternate' },
        { title: 'Über', path: '/about', icon: 'info' }
      ]
    }
  }
}
</script>

<style>
</style>
