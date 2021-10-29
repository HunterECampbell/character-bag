<template>
  <div id="app">
    <transition name="component-fade" mode="out-in">
      <router-view to="/" />
    </transition>
  </div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
}
</style>
