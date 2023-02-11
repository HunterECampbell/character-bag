<script lang="ts" setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from '@/stores/user/user.store';
import { decodeCredential, useOneTap, type CredentialResponse } from 'vue3-google-signin';
import { AlertTypeOptions, RouteNameOptions, SessionStorageOptions } from '@/types';
import { tablet, windowHeight, windowWidth } from '@/utils';

import BagLoginIcon from '@/assets/svg-components/bag-login-icon.vue';
import { GoogleSignInButton } from 'vue3-google-signin';
import MyCard from '@/components/my-components/MyCard.vue';
import MyModal from '@/components/my-components/MyModal.vue';
import PrivacyPolicy from '@/components/consent-forms/PrivacyPolicy.vue';
import TermsAndConditions from '@/components/consent-forms/TermsAndConditions.vue';

const generalStore = useGeneralStore();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

useOneTap({
  cancelOnTapOutside: false,
  onSuccess: (response: CredentialResponse): Promise<void> => loginSucceeded(response),
  onError: (): void => loginFailed(),
});

const showTermsAndConditions = ref(true);
const showPrivacyPolicy = ref(false);

const loginFailed = (): void => {
  generalStore.setLoading(false);
  generalStore.showAlertModal(AlertTypeOptions.Error, t('login.alert_message'));
  console.error('Google Login Failed');
};
const loginSucceeded = async (response: CredentialResponse): Promise<void> => {
  generalStore.setLoading(true, t('login.loading_message'));
  const { credential } = response;
  if (credential) sessionStorage.setItem(SessionStorageOptions.JWT, credential);

  if (sessionStorage.getItem(SessionStorageOptions.JWT)) {
    try {
      const userData = decodeCredential(
        sessionStorage.getItem(SessionStorageOptions.JWT) as string,
      );
      const { uuid, theme } = await userStore.login(userData.id);
      userStore.setUserData({
        email: userData.email,
        given_name: userData.given_name,
        picture: userData.picture,
        uuid,
        theme,
      });
      generalStore.setLoading(false);

      router.push({ name: RouteNameOptions.CharacterBag });
    } catch (err) {
      sessionStorage.removeItem(SessionStorageOptions.JWT);
      sessionStorage.removeItem(SessionStorageOptions.LoggedIn);
      generalStore.setLoading(false);
      generalStore.showAlertModal(AlertTypeOptions.Error, t('login.alert_message'));
      console.error('There was a problem logging in.', err);
    }
  }
};
</script>

<template>
  <my-card
    id="login-view"
    class="py-16 flex-center-column"
    :width="windowWidth > tablet ? '40%' : '80%'"
    :height="windowHeight <= tablet ? '55%' : ''"
  >
    <section id="login-main-top-area" class="flex-center-column">
      <BagLoginIcon id="login-icon" />
      <h1 class="header">{{ $t('login.header') }}</h1>
      <!-- TODO: This should include a link to the Welcome Page. Something like "Learn More". -->
    </section>

    <section id="login-main-bottom-area" class="mt-8 flex-center-column">
      <GoogleSignInButton id="login-btn" @success="loginSucceeded" @error="loginFailed" />
    </section>
  </my-card>

  <my-modal
    v-if="showTermsAndConditions"
    id="terms-and-conditions-modal"
    class="overflow"
    height="80%"
    width="50%"
    :finish-button-label="$t('login.buttons.continue')"
  >
    <TermsAndConditions show-checkbox />
  </my-modal>

  <my-modal
    v-if="showPrivacyPolicy"
    id="privacy-policy-modal"
    class="overflow"
    height="80%"
    width="50%"
    :finish-button-label="$t('login.buttons.continue')"
  >
    <PrivacyPolicy show-checkbox />
  </my-modal>
</template>

<style lang="scss" scoped>
#login-view {
  color: $primary-text;

  #login-main-top-area {
    #login-icon {
      fill: none;
      height: 300px;

      ::v-deep(path) {
        stroke: $primary;

        &:last-child {
          fill: $primary;
        }
      }
    }
  }
}

@media (max-height: $tablet) {
  #login-icon {
    height: 175px !important;
  }
}
</style>
