<script lang="ts" setup></script>

<template>
  <div id="header-bar">
    <div id="left-header-area" class="pl-4"></div>

    <div id="center-header-area"></div>

    <div id="right-header-area" class="pr-4"></div>
  </div>
</template>

<style lang="scss" scoped>
#header-bar {
  @extend .d-grid;
  @extend .raised;

  height: 64px;
  width: 100vw;
  background: white;
  grid-template-columns: 1fr 64px 1fr;
  align-items: center;

  #left-header-area {
    @extend .d-grid;

    grid-column: 1;
    justify-content: start;
  }

  #center-header-area {
    @extend .d-grid;

    grid-column: 2;
    justify-content: center;
  }

  #right-header-area {
    @extend .d-grid;

    grid-column: 3;
    justify-content: right;
  }
}
</style>
