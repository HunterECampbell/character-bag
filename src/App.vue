<template>
  <main id="app">
    <router-view to="/" />
  </main>
</template>

<style lang="scss">
@import "@/styles/index.scss";

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  height: 100vh;
  width: 100vw;
  display: flex;
  color: white;
  overflow: auto;
}
</style>
