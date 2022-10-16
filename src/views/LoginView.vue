<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useOneTap, type CredentialResponse } from 'vue3-google-signin';
import { useGeneralStore } from '@/stores/general';
import { useUserStore } from '@/stores/user';

import BagLoginIcon from '@/assets/svg-components/bag-login-icon.vue';

const { t } = useI18n();

const generalStore = useGeneralStore();
const router = useRouter();
const userStore = useUserStore();

useOneTap({
  onSuccess: (response: CredentialResponse) => loginSucceeded(response),
  onError: () => loginFailed(),
});

const loginFailed = () => {
  console.error('Google Login Failed');
  generalStore.showAlertError(t('login.login_error'));
};
const loginSucceeded = (response: CredentialResponse) => {
  const token = response.credential;
  sessionStorage.setItem('jwt', token as string);

  if (sessionStorage.getItem('jwt')) {
    // TODO: Send jwt to BE to process user data (username, email)
    // Probably: userStore.setUserData(token);

    router.push({ name: 'CharacterBagView' });
  }
};
</script>

<template>
  <v-card
    id="login-card"
    class="mx-auto mt-16 py-12 px-8 text-center rounded-lg elevation-4 d-flex justify-center align-center flex-column"
    color="global-white"
  >
    <BagLoginIcon id="bag-logo-login-icon" class="my-2 mx-auto" />

    <h1 id="login-header">
      {{ $t('login.header') }}
    </h1>
    <p id="login-subheader">
      {{ $t('login.subheader') }}
    </p>

    <GoogleSignInButton class="mt-6" @success="loginSucceeded" @error="loginFailed" />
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

@media (max-width: $phone) {
  #login-card {
    width: 80%;

    #login-subheader {
      font-size: 20px !important;
    }
  }
}
</style>
