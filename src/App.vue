<script lang="ts" setup>
import { onMounted, watch } from 'vue';
import { useTheme } from 'vuetify';
import { useGeneralStore } from '@/stores/general';

import BagLoader from '@/components/general/BagLoader.vue';
import HeaderBar from '@/components/general/HeaderBar.vue';

const vuetifyTheme = useTheme();

const generalStore = useGeneralStore();

onMounted(async () => {
  generalStore.setIsLoading(true);

  try {
    window.addEventListener('resize', updateBackground);
    generalStore.setThemeColor();
  } catch {
    generalStore.setIsLoading(false);
  }

  // TODO: Call backend to see if user is already authenticated

  generalStore.setIsLoading(false);
});

watch(
  () => generalStore.currentColorGetter,
  (currentColor) => {
    vuetifyTheme.global.name.value = currentColor;
  },
);

const updateBackground = () => {
  generalStore.setThemeColor({ color: generalStore.currentColor, forceUpdate: true });
};
</script>

<template>
  <v-app id="app" class="h-screen overflow-auto d-flex flex-column">
    <HeaderBar />

    <v-main>
      <router-view />

      <BagLoader :isLoading="generalStore.isLoadingGetter" />
      <v-alert
        id="global-alert"
        v-model="generalStore.showAlert"
        class="elevation-4 rounded-lg"
        :type="generalStore.alertTypeGetter"
        width="fit-content"
        max-height="64px"
        location="bottom center"
        position="absolute"
        closable
      >
        {{ generalStore.alertMessageGetter }}
      </v-alert>
    </v-main>
  </v-app>
</template>

<style lang="scss" scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  width: 100vw;
  color: $global-dark;
  background: transparent;

  #global-alert {
    bottom: 32px !important;
  }
}
</style>
