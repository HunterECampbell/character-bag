<template>
  <main id="app">
    <Header />

    <router-view to="/" />
  </main>
</template>

<script>
import { mapMutations } from "vuex";
import Header from "@/components/general/Header.vue";

export default {
  name: "App",
  components: {
    Header,
  },
  created() {
    this.setBackgroundColor();
  },
  methods: {
    ...mapMutations("general", ["setBackgroundColor"]),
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
  color: white;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
</style>
