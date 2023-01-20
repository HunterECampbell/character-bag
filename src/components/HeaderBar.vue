<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { RouteNameOptions } from '@/types';

import BagLogoIcon from '@/assets/svg-components/bag-logo-icon.vue';
import MyButtonIcon from './my-components/MyButtonIcon.vue';

const route = useRoute();
const router = useRouter();
const { t } = useI18n();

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
const onCharacterBagPage = computed((): boolean => {
  return route.name === RouteNameOptions.CharacterBag;
});
const onLoginPage = computed((): boolean => {
  return route.name === RouteNameOptions.Login;
});
</script>

<template>
  <div id="header-bar">
    <div id="left-header-area" class="pl-4">
      <p id="header-text" class="ma-0">{{ header }}</p>
    </div>

    <div id="center-header-area">
      <my-button-icon
        :title="$t('header.buttons.titles.home')"
        :disabled="onLoginPage || onCharacterBagPage"
        @click="goHome"
      >
        <BagLogoIcon id="header-bag-logo" />
      </my-button-icon>
    </div>

    <div id="right-header-area" class="pr-4"></div>
  </div>
</template>

<style lang="scss" scoped>
#header-bar {
  @extend .d-grid;
  @extend .raised;

  height: 64px;
  width: 100vw;
  background: white;
  grid-template-columns: 1fr 64px 1fr;
  align-items: center;

  #left-header-area {
    @extend .d-grid;

    grid-column: 1;
    justify-content: start;

    #header-text {
      font-size: 24px;
      font-weight: bold;
    }
  }

  #center-header-area {
    @extend .d-grid;

    grid-column: 2;
    justify-content: center;

    #header-bag-logo {
      fill: $primary;
    }
  }

  #right-header-area {
    @extend .d-grid;

    grid-column: 3;
    justify-content: right;
  }
}
</style>
