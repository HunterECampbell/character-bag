<script lang="ts" setup>
import { RouterView } from 'vue-router';
import { useGeneralStore } from '@/stores/general/general.store';

import MyLoader from './components/my-components/MyLoader.vue';

const generalStore = useGeneralStore();
</script>

<template>
  <RouterView />

  <my-loader v-if="generalStore.loading" />
</template>
