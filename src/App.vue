<!-- <script>
import { mapGetters, mapMutations } from 'vuex';
import Alert from '@/components/general/Alert.vue';
import Header from '@/components/general/Header.vue';

export default {
  name: 'App',
  components: {
    Alert,
    Header,
  },
  computed: {
    ...mapGetters('general', [
      'alertMessage',
      'currentColor',
      'showAlertError',
      'showAlertSuccess',
    ]),
  },
  async created() {
    this.setIsLoading(true);

    window.addEventListener('resize', this.updateBackground);
    this.setBackgroundColor();

    const user = await this.$gapi.getCurrentUser();
    const [userInfo, authData] = await Promise.all([
      user.getBasicProfile(),
      user.getAuthResponse(),
    ]);

    if (userInfo && Object.entries(authData).length > 0) {
      const [username, email, token] = await Promise.all([
        userInfo.getGivenName(),
        userInfo.getEmail(),
        authData.id_token,
      ]);

      let payload = {
        username,
        email,
        token,
      };
      this.setUserData(payload);
    } else this.setUserData({});

    this.setIsLoading(false);
  },
  methods: {
    ...mapMutations('general', ['setBackgroundColor', 'setIsLoading']),
    ...mapMutations('users', ['setUserData']),
    updateBackground() {
      this.setBackgroundColor({ color: this.currentColor, forceUpdate: true });
    },
  },
};
</script> -->

<script lang="ts" setup></script>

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
