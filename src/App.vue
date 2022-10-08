<script lang="ts" setup>
import { onMounted, watch } from 'vue';
import { useTheme } from 'vuetify';
import { useGeneralStore } from '@/stores/general';
// import { useUserStore } from '@/stores/user';
// import Alert from '@/components/general/Alert.vue';
import HeaderBar from '@/components/general/HeaderBar.vue';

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

    <router-view to="/" />

    <!-- <Alert :message="alertMessage" :showError="showAlertError" :showSuccess="showAlertSuccess" /> -->
  </main>
</template>

<!-- The trianglify background won't work if this is scoped -->
<!-- eslint-disable-next-line vue-scoped-css/enforce-style-type -->
<style lang="scss">
@import '@/styles/index.scss';

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  width: 100vw;
  color: $global-dark;
}
</style>
