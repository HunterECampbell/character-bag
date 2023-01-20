<script lang="ts" setup>
import { computed } from 'vue';
import { useUserStore } from '@/stores/user/user.store';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { RouteNameOptions, type UserData } from '@/types';

import BagLogoIcon from '@/assets/svg-components/bag-logo-icon.vue';
import MyButton from './my-components/MyButton.vue';
import MyButtonIcon from './my-components/MyButtonIcon.vue';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

const goHome = (): void => {
  if (!sessionStorage.getItem('loggedIn') && !onLoginPage.value)
    router.push({ name: RouteNameOptions.Login });
  if (sessionStorage.getItem('loggedIn') && !onCharacterBagPage.value)
    router.push({ name: RouteNameOptions.CharacterBag });
};
const header = computed((): string => {
  if (onLoginPage.value) return t('pages.login');
  else if (onCharacterBagPage.value) return t('pages.character_bag');
  else return '';
});
const loggedIn = computed((): string | null => {
  return sessionStorage.getItem('loggedIn');
});
const onCharacterBagPage = computed((): boolean => {
  return route.name === RouteNameOptions.CharacterBag;
});
const onLoginPage = computed((): boolean => {
  return route.name === RouteNameOptions.Login;
});
const userData = computed((): UserData => {
  return userStore.userData;
});
</script>

<template>
  <div id="header-bar" class="grid raised">
    <div id="left-header-area" class="pl-4 grid">
      <p id="header-text" class="ma-0">{{ header }}</p>
    </div>

    <div id="center-header-area" class="grid">
      <my-button-icon
        :title="$t('header.buttons.titles.home')"
        :disabled="onLoginPage || onCharacterBagPage"
        @click="goHome"
      >
        <BagLogoIcon id="header-bag-logo" />
      </my-button-icon>
    </div>

    <div id="right-header-area" class="pr-4 grid">
      <my-button v-if="loggedIn" :title="$t('header.buttons.titles.profile')">
        <img :src="userData.picture" />
        <p id="username">{{ userData.given_name }}</p>
      </my-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#header-bar {
  height: 64px;
  width: 100vw;
  background: white;
  grid-template-columns: 1fr 64px 1fr;
  align-items: center;

  #left-header-area {
    grid-column: 1;
    justify-content: start;

    #header-text {
      font-size: 24px;
      font-weight: bold;
    }
  }

  #center-header-area {
    grid-column: 2;
    justify-content: center;

    #header-bag-logo {
      fill: $primary;
    }
  }

  #right-header-area {
    grid-column: 3;
    justify-content: right;
  }
}
</style>
