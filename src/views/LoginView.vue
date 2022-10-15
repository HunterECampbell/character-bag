<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useGeneralStore } from '@/stores/general';
import { useUserStore } from '@/stores/user';

import BagLoader from '@/components/general/BagLoader.vue';
import BagLoginIcon from '@/assets/svg-components/bag-login-icon.vue';

const { t } = useI18n();

const generalStore = useGeneralStore();
// const googleAuthParams = {
//   client_id: process.env.VUE_APP_GOOGLE_CLIENT_ID,
// };
// const googleRenderParams = {
//   height: 48,
//   width: 250,
// };
const router = useRouter();
const userStore = useUserStore();

// const onFailure = () => {
//   generalStore.showAlertError(t('login.login_error'));
// };
const signIn = async () => {
  // const loginData = await this.$gapi.login();
  // const authData = await loginData.currentUser.getAuthResponse();

  generalStore.setIsLoading(true);

  // localStorage.setItem('isSignedIn', loginData.currentUser.isSignedIn());
  if (localStorage.getItem('isSignedIn')) {
    // const user = await this.$gapi.getCurrentUser();
    // const userInfo = await user.getBasicProfile();

    // const [username, email, token] = await Promise.all([
    //   userInfo.getGivenName(),
    //   userInfo.getEmail(),
    //   authData.id_token,
    // ]);

    // const payload = {
    //   username,
    //   email,
    //   token,
    // };
    // userStore.setUserData(payload);
    router.push({ name: 'CharacterBag' });
  }

  generalStore.setIsLoading(false);
};
</script>

<template>
  <BagLoader :isLoading="generalStore.isLoadingGetter" />

  <v-card
    v-show="!generalStore.isLoadingGetter"
    id="login-card"
    class="mx-auto mt-16 py-12 px-8 text-center d-flex justify-center align-center flex-column"
    color="global-white"
  >
    <BagLoginIcon id="bag-logo-login-icon" class="my-2 mx-auto" />

    <h1 id="login-header">
      {{ $t('login.header') }}
    </h1>
    <p id="login-subheader">
      {{ $t('login.subheader') }}
    </p>

    <v-btn
      id="google-sign-in-button"
      class="mt-8 px-8"
      :title="$t('login.buttons.titles.sign_in')"
      color="primary"
      @click="signIn"
    >
      <img
        id="google-icon"
        class="mr-4 pa-2 rounded-circle"
        src="@/assets/pngs/GoogleIcon.png"
        alt="Google Icon"
      />
      <p id="login-button-text">
        {{ $t('login.buttons.sign_in') }}
      </p>
    </v-btn>
  </v-card>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#login-card {
  width: 40%;

  $icon-size: 150px;
  #bag-logo-login-icon {
    fill: none;
    stroke: $global-dark;
    stroke-width: 2px;
    height: $icon-size;
    width: $icon-size;
  }

  #login-header {
    font-size: 40px;
  }

  #login-subheader {
    font-size: 24px;
  }
}

#google-sign-in-button {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 64px;
  font-size: 18px;

  $google-icon-size: 40px;
  #google-icon {
    background: var(--secondary-color);
    height: $google-icon-size;
    width: $google-icon-size;
  }

  #login-button-text {
    margin-top: 3px;
  }
}

@media (max-width: $phone) {
  #login-card {
    width: 80%;

    #login-subheader {
      font-size: 20px !important;
    }
  }
}
</style>
