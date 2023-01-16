<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from '@/stores/user/user.store';
import { useOneTap, type CredentialResponse } from 'vue3-google-signin';

import BagLoginIcon from '@/assets/svg-components/bag-login-icon.vue';
import MyCard from '@/components/my-components/MyCard.vue';

const router = useRouter();
const generalStore = useGeneralStore();
const { t } = useI18n();
const userStore = useUserStore();

useOneTap({
  onSuccess: (response: CredentialResponse): Promise<void> => loginSucceeded(response),
  onError: (): void => loginFailed(),
});

const loginFailed = (): void => {
  console.error('Google Login Failed');
  generalStore.setLoading(false);
  // generalStore.showAlertError(t('login.login_error'));
};
const loginSucceeded = async (response: CredentialResponse): Promise<void> => {
  generalStore.setLoading(true, t('login.loading_message'));
  const { credential } = response;
  if (credential) sessionStorage.setItem('jwt', credential);

  if (sessionStorage.getItem('jwt')) {
    try {
      await userStore.login();
      generalStore.setLoading(false);
      router.push({ name: 'CharacterBag' });
    } catch (err) {
      sessionStorage.removeItem('jwt');
      sessionStorage.removeItem('loggedIn');
      generalStore.setLoading(false);
      generalStore.showAlertModal('error', 'abcd');
    }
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
