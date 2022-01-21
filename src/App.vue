<template>
  <main id="app">
    <Header />

    <router-view to="/" />

    <Alert
      :message="alertMessage"
      :showError="showAlertError"
      :showSuccess="showAlertSuccess"
    />
  </main>
</template>

<script>
import { mapGetters, mapMutations } from "vuex";
import Alert from "@/components/general/Alert.vue";
import Header from "@/components/general/Header.vue";

export default {
  name: "App",
  components: {
    Alert,
    Header,
  },
  computed: {
    ...mapGetters("general", [
      "alertMessage",
      "currentColor",
      "showAlertError",
      "showAlertSuccess",
    ]),
  },
  created() {
    window.addEventListener("resize", this.updateBackground);
    this.setBackgroundColor();
  },
  methods: {
    ...mapMutations("general", ["setBackgroundColor"]),
    updateBackground() {
      this.setBackgroundColor({ color: this.currentColor });
    },
  },
};
</script>

<style lang="scss">
@import "@/styles/index.scss";

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  height: 100vh;
  width: 100vw;
  display: flex;
  color: var(--primary-text-color);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
</style>
