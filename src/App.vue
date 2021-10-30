<template>
  <div id="app">
    <router-view to="/" />
  </div>
</template>

<style lang="scss">
@import "@/styles/index.scss";

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  height: 100vh;
  width: 100vw;
  display: flex;
  color: white;
}
</style>
