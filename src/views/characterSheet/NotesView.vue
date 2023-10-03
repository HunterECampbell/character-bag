<script lang="ts" setup>
import NotesArea from '@/components/character-sheet/NotesArea.vue';

import MyDivider from '@/components/my-components/MyDivider.vue';
</script>

<template>
  <div id="notes-view" class="flex flex-column">
    <NotesArea class="flex-grow-1" />
    <MyDivider />
  </div>
</template>

<style lang="scss" scoped>
#notes-view {
  height: 100%;
}
</style>
