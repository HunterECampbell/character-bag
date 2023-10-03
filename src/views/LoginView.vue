<script lang="ts" setup>
import { ref } from 'vue';
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import { useRouter, type RouteLocationPathRaw } from 'vue-router';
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

useHead({
  title: t('pages.login'),
  meta: [
    {
      name: 'description',
      content: t('pages.meta_tags.login.content'),
    },
  ],
});

useOneTap({
  cancelOnTapOutside: false,
  onSuccess: (response: CredentialResponse): Promise<void> => loginSucceeded(response),
  onError: (): void => loginFailed(),
});

const acceptedPrivacyPolicy = ref(false);
const acceptedTermsAndConditions = ref(false);
const privacyPolicyKey = ref(0);
const showPrivacyPolicy = ref(false);
const showTermsAndConditions = ref(false);
const termsAndConditionsKey = ref(0);

const cancelPrivacyPolicy = (): void => {
  acceptedPrivacyPolicy.value = false;
  showPrivacyPolicy.value = false;
  clearUserLoginProgress();
};
const cancelTermsAndConditions = (): void => {
  acceptedTermsAndConditions.value = false;
  showTermsAndConditions.value = false;
  clearUserLoginProgress();
};
const clearUserLoginProgress = (): void => {
  userStore.resetUserData();
  sessionStorage.removeItem(SessionStorageOptions.JWT);
  sessionStorage.removeItem(SessionStorageOptions.LoggedIn);
};
const finishPrivacyPolicy = async (): Promise<void> => {
  if (!acceptedPrivacyPolicy.value) {
    console.error(t('privacy_policy.error'));
    fixPrivacyPolicyModal();
    return;
  }

  await userStore.acceptPrivacyPolicy();
  showPrivacyPolicy.value = false;
  tryToFinishLogin();
};
const finishTermsAndConditions = async (): Promise<void> => {
  if (!acceptedTermsAndConditions.value) {
    console.error(t('terms_and_conditions.error'));
    fixTermsAndConditionsModal();
    return;
  }

  await userStore.acceptTermsAndConditions();
  showTermsAndConditions.value = false;
  tryToFinishLogin();
};
const fixPrivacyPolicyModal = (): void => {
  privacyPolicyKey.value++;
};
const fixTermsAndConditionsModal = (): void => {
  termsAndConditionsKey.value++;
};
const loginFailed = (): void => {
  generalStore.setLoading({ value: false });
  generalStore.showAlertModal({ type: AlertTypeOptions.Error, message: t('login.alert_message') });
  console.error('Google Login Failed');
};
const loginSucceeded = async (response: CredentialResponse): Promise<void> => {
  generalStore.setLoading({ value: true, message: t('login.loading_message') });
  const { credential } = response;
  if (credential) sessionStorage.setItem(SessionStorageOptions.JWT, credential);

  if (sessionStorage.getItem(SessionStorageOptions.JWT)) {
    try {
      const userData = decodeCredential(
        sessionStorage.getItem(SessionStorageOptions.JWT) as string,
      );
      const userDataToSend = {
        id: userData.id,
        email: userData.email,
        given_name: userData.given_name,
        picture: userData.picture,
      };
      const { hasAcceptedPrivacyPolicy, hasAcceptedTermsAndConditions, id, theme } =
        await userStore.startLogin(userDataToSend);

      userStore.setUserData({
        id,
        email: userData.email,
        given_name: userData.given_name,
        picture: userData.picture,
        theme,
      });
      acceptedPrivacyPolicy.value = hasAcceptedPrivacyPolicy;
      acceptedTermsAndConditions.value = hasAcceptedTermsAndConditions;

      generalStore.setLoading({ value: false });

      tryToFinishLogin();
    } catch (err) {
      sessionStorage.removeItem(SessionStorageOptions.JWT);
      sessionStorage.removeItem(SessionStorageOptions.LoggedIn);
      generalStore.setLoading({ value: false });
      generalStore.showAlertModal({
        type: AlertTypeOptions.Error,
        message: t('login.alert_message'),
      });
      console.error('There was a problem logging in.', err);
    }
  }
};
const setAcceptedPrivacyPolicy = (value: boolean): void => {
  acceptedPrivacyPolicy.value = value;
};
const setAcceptedTermsAndConditions = (value: boolean): void => {
  acceptedTermsAndConditions.value = value;
};
const tryToFinishLogin = async (): Promise<void> => {
  if (!acceptedTermsAndConditions.value) {
    showTermsAndConditions.value = true;
    return;
  } else if (!acceptedPrivacyPolicy.value) {
    showPrivacyPolicy.value = true;
    return;
  }

  await userStore.finishLogin({
    id: userStore.userData.id,
    theme: userStore.theme,
    hasAcceptedPrivacyPolicy: acceptedPrivacyPolicy.value,
    hasAcceptedTermsAndConditions: acceptedTermsAndConditions.value,
  });
  console.log(
    'here',
    window.location,
    router.currentRoute,
    typeof router.currentRoute.value.query.redirect,
    router.currentRoute.value.query.redirect,
  );
  const redirect = (router.currentRoute.value.query.redirect as string) || '';
  redirect ? router.push({ path: redirect }) : router.push({ name: RouteNameOptions.CharacterBag });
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
      <!-- https://vue3-google-signin.vercel.app/ -->
      <GoogleSignInButton id="login-btn" @success="loginSucceeded" @error="loginFailed" />
    </section>
  </my-card>

  <my-modal
    v-if="showTermsAndConditions"
    id="terms-and-conditions-modal"
    :key="termsAndConditionsKey"
    class="overflow"
    height="80%"
    width="60%"
    :disable-finish-button="!acceptedTermsAndConditions"
    :finish-button-label="$t('login.buttons.continue')"
    @cancel-click="cancelTermsAndConditions"
    @finish-click="finishTermsAndConditions"
  >
    <TermsAndConditions show-checkbox @accepted-terms="setAcceptedTermsAndConditions" />
  </my-modal>

  <my-modal
    v-if="showPrivacyPolicy"
    id="privacy-policy-modal"
    :key="privacyPolicyKey"
    class="overflow"
    height="80%"
    width="60%"
    :disable-finish-button="!acceptedPrivacyPolicy"
    :finish-button-label="$t('login.buttons.continue')"
    @cancel-click="cancelPrivacyPolicy"
    @finish-click="finishPrivacyPolicy"
  >
    <PrivacyPolicy show-checkbox @accepted-policy="setAcceptedPrivacyPolicy" />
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
