<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { mdiCog, mdiLogout } from '@mdi/js';
import { useUserStore } from '@/stores/user/user.store';
import { RouteNameOptions, SessionStorageOptions, type UserData } from '@/types';
import { logout } from '@/utils';

import BagLogoIcon from '@/assets/svg-components/bag-logo-icon.vue';
import MyButton from './my-components/MyButton.vue';
import MyButtonIcon from './my-components/MyButtonIcon.vue';
import SvgIcon from '@jamescoyle/vue-icon';

interface ProfileOption {
  name: string;
  icon: string;
  func: () => void;
}

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

const showProfileOptions = ref(false);

const goToSettings = (): void => {
  toggleProfileOptions();
  if (!onSettingsPage.value) router.push({ name: RouteNameOptions.Settings });
};
const logoutUser = (): void => {
  toggleProfileOptions();
  logout();
};
const profileOptions: ProfileOption[] = [
  {
    name: t('header.profile_options.settings'),
    icon: mdiCog,
    func: goToSettings,
  },
  {
    name: t('header.profile_options.logout'),
    icon: mdiLogout,
    func: logoutUser,
  },
];

const header = computed((): string => {
  if (onLoginPage.value) return `${t('pages.developing.title')} - ${APP_VERSION}`;
  else if (onWelcomePage.value) return `${t('pages.developing.title')} - ${APP_VERSION}`;
  else if (onCharacterBagPage.value) return t('pages.character_bag');
  else if (onCharacterSheetPage.value) return t('pages.character_sheet');
  else if (onSettingsPage.value) return t('pages.settings');
  else return '';
});
const onWelcomePage = computed((): boolean => {
  return route.name === RouteNameOptions.Welcome;
});
const onCharacterBagPage = computed((): boolean => {
  return route.name === RouteNameOptions.CharacterBag;
});
const onCharacterSheetPage = computed((): boolean => {
  return (
    route.name === RouteNameOptions.CharacterSheet ||
    route.name === RouteNameOptions.CharacterDetails ||
    route.name === RouteNameOptions.Combat ||
    route.name === RouteNameOptions.SkillsAndAttributes ||
    route.name === RouteNameOptions.Inventory
  );
});
const onLoginPage = computed((): boolean => {
  return route.name === RouteNameOptions.Login;
});
const onSettingsPage = computed((): boolean => {
  return route.name === RouteNameOptions.Settings;
});
const userData = computed((): UserData => {
  return userStore.userData;
});

const goHome = (): void => {
  if (!sessionStorage.getItem(SessionStorageOptions.LoggedIn) && !onLoginPage.value)
    router.push({ name: RouteNameOptions.Login });
  else if (!sessionStorage.getItem(SessionStorageOptions.LoggedIn) && onLoginPage.value)
    router.push({ name: RouteNameOptions.Welcome });

  if (sessionStorage.getItem(SessionStorageOptions.LoggedIn) && !onCharacterBagPage.value)
    router.push({ name: RouteNameOptions.CharacterBag });
};
const goToLogin = (): void => {
  router.push({ name: RouteNameOptions.Login });
};
const toggleProfileOptions = (): void => {
  showProfileOptions.value = !showProfileOptions.value;
};
</script>

<template>
  <div id="header-bar" class="grid raised">
    <div id="left-header-area" class="pl-6 grid">
      <p id="header-text" class="ma-0">{{ header }}</p>
    </div>

    <div id="center-header-area" class="grid">
      <my-button-icon
        id="home-button"
        :title="$t('header.buttons.titles.home')"
        :disabled="onWelcomePage || onCharacterBagPage"
        @click="goHome"
      >
        <BagLogoIcon id="header-bag-logo" />
      </my-button-icon>
    </div>

    <div id="right-header-area" class="pr-4 grid">
      <my-button
        v-if="!userData.given_name && !onLoginPage"
        id="login-button"
        :title="$t('header.buttons.titles.login')"
        @click="goToLogin"
      >
        <p id="login" class="my-0">{{ $t('header.buttons.titles.login') }}</p>
      </my-button>

      <my-button
        v-if="userData.given_name && !onLoginPage"
        id="profile-button"
        class="flex-center-row"
        :title="$t('header.buttons.titles.profile')"
        @click="toggleProfileOptions"
      >
        <img
          v-if="userData.picture"
          id="profile-picture"
          class="rounded-circle"
          :src="userData.picture"
        />
        <p id="username" class="my-0 ml-3">{{ userData.given_name }}</p>
      </my-button>
      <div
        v-if="showProfileOptions"
        id="profile-options"
        v-click-outside="toggleProfileOptions"
        class="py-2 raised rounded"
      >
        <div
          v-for="profileOption in profileOptions"
          :key="profileOption.name"
          class="profile-list-item px-4 flex align-center"
          @click="profileOption.func"
        >
          <svg-icon class="profile-list-item-icon" type="mdi" :path="profileOption.icon" />
          <p class="profile-list-item-text pl-3">{{ profileOption.name }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#header-bar {
  height: 64px;
  width: 100vw;
  background: $secondary-background;
  grid-template-columns: 1fr 64px 1fr;
  align-items: center;
  z-index: 1000;

  #left-header-area {
    grid-column: 1;
    justify-content: start;
    height: 100%;
    align-items: center;

    #header-text {
      font-size: 24px;
      font-weight: bold;
    }
  }

  #center-header-area {
    grid-column: 2;
    justify-content: center;

    #home-button {
      &:hover {
        &:disabled {
          #header-bag-logo {
            fill: $primary;
          }
        }

        #header-bag-logo {
          fill: $primary-text;
        }
      }

      #header-bag-logo {
        fill: $primary;
      }
    }
  }

  #right-header-area {
    grid-column: 3;
    justify-content: right;

    #profile-button {
      padding-top: 8px;
      padding-bottom: 8px;
      color: $primary-text;

      #profile-picture {
        height: 32px;
      }
    }

    #profile-options {
      background: $secondary-background;
      position: absolute;
      right: 16px;
      top: 64px;

      .profile-list-item {
        &:hover {
          @extend .cursor-hover;
          @extend .transition;

          background: lighten($primary-background, 2%);
        }

        .profile-list-item-icon {
          width: 32px;
        }

        .profile-list-item-text {
          width: 100px;
          text-align: left;
        }
      }
    }
  }
}
</style>
