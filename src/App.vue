<template>
  <div id="app">
    <transition name="component-fade" mode="out-in">
      <router-view to="/" />
    </transition>
  </div>
</template>

<style lang="scss">
@import "@/styles/index.scss";

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
}
</style>
