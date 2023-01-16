<script lang="ts" setup>
import { useRouter } from 'vue-router';
import { useOneTap, type CredentialResponse } from 'vue3-google-signin';

import BagLoginIcon from '@/assets/svg-components/bag-login-icon.vue';
import MyCard from '@/components/my-components/MyCard.vue';

const router = useRouter();

useOneTap({
  onSuccess: (response: CredentialResponse): void => loginSucceeded(response),
  onError: (): void => loginFailed(),
});

const loginFailed = (): void => {
  console.error('Google Login Failed');
  // generalStore.showAlertError(t('login.login_error'));
};
const loginSucceeded = (response: CredentialResponse): void => {
  const { credential } = response;
  if (credential) sessionStorage.setItem('jwt', credential);

  if (sessionStorage.getItem('jwt')) {
    // TODO: Send jwt to Backend to process user data
    // Probably: userStore.setUserData(credential);
    router.push({ name: 'CharacterBag' });
  }
};
</script>

<template>
  <my-card id="login-view" class="py-16" width="40%">
    <section id="login-main-top-area" class="flex-center-column">
      <BagLoginIcon id="login-icon" />
      <h1 class="h-main">{{ $t('login.header') }}</h1>
    </section>

    <section id="login-main-bottom-area" class="mt-8 flex-center-column">
      <GoogleSignInButton id="login-btn" @success="loginSucceeded" @error="loginFailed" />
    </section>
  </my-card>
</template>

<style lang="scss" scoped>
#login-view {
  #login-main-top-area {
    #login-icon {
      fill: none;
      height: 300px;
    }
  }
}
</style>
