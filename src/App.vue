<script lang="ts" setup>
import { RouterView } from 'vue-router';
import { useGeneralStore } from '@/stores/general/general.store';

import MyAlert from './components/my-components/MyAlert.vue';
import MyLoader from './components/my-components/MyLoader.vue';

const generalStore = useGeneralStore();
</script>

<template>
  <RouterView />

  <my-alert v-if="generalStore.showAlert" />
  <my-loader v-if="generalStore.loading" />
</template>
