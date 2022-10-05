<script lang="ts" setup>
import { onMounted } from 'vue';
import { useGeneralStore } from '@/stores/general';
// import { useUserStore } from '@/stores/user';
// import Alert from '@/components/general/Alert.vue';
// import Header from '@/components/general/Header.vue';

const generalStore = useGeneralStore();
// const userStore = useUserStore();

onMounted(async () => {
  generalStore.setIsLoading(true);

  window.addEventListener('resize', updateBackground);
  generalStore.setBackgroundColor();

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

const updateBackground = () => {
  generalStore.setBackgroundColor({ color: generalStore.currentColor, forceUpdate: true });
};
</script>

<template>
  <main id="app">
    <!-- <Header /> -->

    <router-view to="/" />

    <!-- <Alert :message="alertMessage" :showError="showAlertError" :showSuccess="showAlertSuccess" /> -->
  </main>
</template>

<!-- The trianglify background won't work if this is scoped -->
<!-- eslint-disable-next-line vue-scoped-css/enforce-style-type -->
<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  height: 100vh;
  width: 100vw;
  display: flex;
  color: var(--primary-text-color);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
</style>
