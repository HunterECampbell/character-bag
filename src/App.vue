<script lang="ts" setup>
import { onMounted, watch } from 'vue';
import { useTheme } from 'vuetify';
import { useGeneralStore } from '@/stores/general';
// import { useUserStore } from '@/stores/user';

import BagLoader from '@/components/general/BagLoader.vue';
import HeaderBar from '@/components/general/HeaderBar.vue';

import type { AlertType } from '@/global-types';

const generalStore = useGeneralStore();
// const userStore = useUserStore();
const vuetifyTheme = useTheme();

onMounted(async () => {
  generalStore.setIsLoading(true);

  window.addEventListener('resize', updateBackground);
  generalStore.setThemeColor();

  // const user = await this.$gapi.getCurrentUser();
  // const [userInfo, authData] = await Promise.all([user.getBasicProfile(), user.getAuthResponse()]);

  // if (userInfo && Object.entries(authData).length > 0) {
  //   const [username, email, token] = await Promise.all([
  //     userInfo.getGivenName(),
  //     userInfo.getEmail(),
  //     authData.id_token,
  //   ]);

  //   const payload = {
  //     username,
  //     email,
  //     token,
  //   };
  //   userStore.setUserData(payload);
  // } else userStore.setUserData({});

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
  <main id="app" class="h-screen overflow-auto d-flex flex-column">
    <HeaderBar />

    <router-view />

    <!-- GLOBAL COMPONENTS -->
    <BagLoader :isLoading="generalStore.isLoadingGetter" />
    <v-alert
      id="global-alert"
      v-model="generalStore.showAlert"
      class="elevation-4 rounded-lg"
      :type="(generalStore.alertTypeGetter as AlertType)"
      width="fit-content"
      max-height="64px"
      location="bottom center"
      position="absolute"
      closable
    >
      {{ generalStore.alertMessageGetter }}
    </v-alert>
  </main>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  width: 100vw;
  color: $global-dark;

  #global-alert {
    bottom: 32px !important;
  }
}
</style>
