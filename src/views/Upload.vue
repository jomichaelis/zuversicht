<template>
  <div class="upload">
  <v-layout row wrap justify-center class="mt-5">
    <h1 class="heading" style="color: #6B3689">{{ pageTitle }}</h1>
  </v-layout>
  <v-container>
    <v-layout justify-center row wrap>
      <v-form ref="form" v-model="valid" lazy-validation>
          <v-text-field
            v-model="user"
            :rules="userRules"
            prepend-icon="person"
            label="*Ihr Name"
            required />
          <v-file-input
            v-model="image"
            :rules="imageRules"
            accept="image/png, image/jpeg, image/bmp"
            prepend-icon="camera_alt"
            label="*Ihr Bild"
            required />
          <v-text-field
            v-model="title"
            label="Titel"
            required
            hint="Bitte geben Sie Ihrem Bild einen Titel."
            prepend-icon="edit" />
          <v-text-field
            v-model="location"
            label="Ort"
            hint="Wo ist dieses Bild gemacht worden?"
            prepend-icon="location_on" />
          <v-textarea
            v-model="description"
            auto-grow
            label="Beschreibung"
            rows="1"
            required hint="Wieso verbinden Sie Ihr Bild mit dem Wort 'Zuversicht'?"
            prepend-icon="info" />
          <v-checkbox
            v-model="showName"
            label="Möchten Sie, dass Ihr Name sichtbar ist?"
            required />
          <v-checkbox
            v-model="instaPermission"
            label="Sind Sie damit einverstanden, dass St. Laurentius Ihr Bild zeitweise auch auf Instagram und Facebook zeigt?" />
          <v-checkbox
            v-model="checkbox"
            :rules="[v => !!v || 'Bitte bestätigen Sie das Feld!']"
            label="*Hiermit erklären Sie sich mit den Teilnahmebedingungen einverstanden."
            required />
          <v-btn
            :disabled="!valid"
            color="primary"
            @click="submit"
            >
            Senden
          </v-btn>
        </v-form>
      </v-layout>
    </v-container>
    <v-container>
      <v-row justify="center">
        <v-dialog v-model="dialog" width="600px">
          <template v-slot:activator="{ on }">
            <v-btn outlined color="primary" dark v-on="on">Teilnahmebedingungen</v-btn>
          </template>
          <v-card>
            <v-card-title>
              <span class="headline">Teilnahmebedingungen</span>
            </v-card-title>
            <v-card-text>
              Mit dem Upload Ihres Beitrags erklären Sie sich damit einverstanden, dass Ihr Name, Bild und Ihre weiteren Angaben an St. Laurentius Möhrendorf übermittelt werden und dort gespeichert werden.
              <br>Sie erlauben mit dem Abschicken des Formulars automatisch, dass St. Laurentius Möhrendorf Ihr Bild in Verbindung mit Ihren Angaben auf <a target="_blank" href="https://www.moehrendorf-evangelisch.de">www.moehrendorf-evangelisch.de</a> und auf <a target="_blank" href="https://www.zuversicht.web.app">www.zuversicht.web.app</a> veröffentlichen darf.
              <br>Bei Fragen und Anregungen wenden Sie sich bitte an unser <a target="_blank" href="https://www.moehrendorf-evangelisch.de/kontakt">Pfarramt</a>.
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="primary" text @click="dialog = false">Schließen</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </v-container>

    <v-bottom-sheet v-model="sheet" persistent>
      <v-sheet class="text-center" height="300px">
        <v-progress-circular
          v-if="loading"
          indeterminate
          color="primary"
          class="mt-5"
        ></v-progress-circular>
        <v-icon
          class="mt-5"
          v-else
          size="50px"
          color="primary">done</v-icon>
        <h1 v-if="loading" class="pt-3">Hochladen...</h1>
        <h1 v-else class="pt-3">Vielen Dank für Ihren Beitrag!</h1>
        <div class="py-3">Wir überprüfen das noch, dann kommt Ihr Bild online.</div>
        <v-btn :disabled="loading" class="my-3" color="primary" @click="closesheet">Schließen</v-btn>
      </v-sheet>
    </v-bottom-sheet>
  </div>
</template>

<script>

export default {
  name: 'Upload',
  data () {
    return {
      pageTitle: 'Beitragen',
      dialog: false,
      sheet: false,
      valid: true,
      user: '',
      userRules: [
        v => !!v || 'Bitte geben Sie Ihren Namen ein.'
      ],
      image: null,
      imageRules: [
        v => !!v
      ],
      title: '',
      location: '',
      description: '',
      showName: true,
      instaPermission: true,
      checkbox: false
    }
  },
  computed: {
    loading () {
      return this.$store.getters.loading
    }
  },
  methods: {
    submit () {
      if (this.$refs.form.validate()) {
        this.sheet = true
        const postData = {
          user: this.user,
          image: this.image,
          title: this.title,
          location: this.location,
          description: this.description,
          showName: this.showName,
          instaPermission: this.instaPermission
        }
        this.$store.dispatch('uploadPost', postData)
      }
    },
    closesheet () {
      this.sheet = !this.sheet
      this.$router.push('/')
    }
  }
}
</script>
