<!-- <script>
import { mapGetters, mapMutations } from 'vuex';

export default {
  computed: {
    ...mapGetters('users', ['isSignedIn']),
  },
  methods: {
    ...mapMutations('users', ['setUserData']),
    ...mapMutations('general', ['setThemeColor', 'showAlertError']),
  },
};
</script> -->

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { mdiClose, mdiMenu } from '@mdi/js';
import { useGeneralStore } from '@/stores/general';
import { useUserStore } from '@/stores/user';
import { useRoute, useRouter } from 'vue-router';

import { BagLogoIcon } from '@/assets/svg-components';
import NavMenu from '@/components/general/NavMenu.vue';

const generalStore = useGeneralStore();
const route = useRoute();
const router = useRouter();
const showNavMenu = ref(false);
const { t } = useI18n();
const userStore = useUserStore();

const currentPageTitle = computed(() => {
  let pageTitle = '';

  if (route.name === 'ArmorView') pageTitle = t('page_titles.armor');
  if (route.name === 'CharacterBagView') pageTitle = t('page_titles.character_bag');
  // if (route.name === 'CharacterCreation') pageTitle = t('page_titles.character_creation');
  if (route.name === 'DefeatedCreaturesView') pageTitle = t('page_titles.defeated_creatures');
  if (route.name === 'FeaturesAndTraitsView') pageTitle = t('page_titles.features_and_traits');
  if (route.name === 'InventoryView') pageTitle = t('page_titles.inventory');
  if (route.name === 'JournalView') pageTitle = t('page_titles.journal');
  if (route.name === 'NotesView') pageTitle = t('page_titles.notes');
  if (route.name === 'SettingsView') pageTitle = t('page_titles.settings');
  if (route.name === 'SpellLibraryView') pageTitle = t('page_titles.spell_library');
  if (route.name === 'SpellsView') pageTitle = t('page_titles.spells');
  if (route.name === 'StatsView') pageTitle = t('page_titles.stats');
  if (route.name === 'TreasureView') pageTitle = t('page_titles.treasure');
  if (route.name === 'WeaponsView') pageTitle = t('page_titles.weapons');

  return pageTitle;
});

// const logout = async () => {
//   await this.$gapi.logout();

//   sessionStorage.setItem('isSignedIn', await this.$gapi.isSignedIn());

//   if (sessionStorage.getItem('isSignedIn') === 'false') {
//     userStore.setUserData({});
//     generalStore.setThemeColor();

//     routeTo('Login');
//   } else generalStore.showAlertError(t('header.logout_error'));
// };
const routeTo = (routeName: string) => {
  if (route.name !== routeName) router.push({ name: routeName });
  else window.location.reload();
};
</script>

<template>
  <div id="header-area">
    <v-toolbar id="header" class="px-4 elevation-4" color="global-white">
      <div v-if="route.name !== 'LoginView'" id="header-left" class="d-flex align-center">
        <v-dialog v-model="showNavMenu" @click:outside="showNavMenu = false">
          <template #activator="{ props }">
            <v-btn
              v-if="route.name !== 'CharacterCreation'"
              id="nav-menu-button"
              v-bind="props"
              :title="$t('header.buttons.titles.apps')"
              width="48px"
              icon
            >
              <v-icon :icon="mdiMenu" color="primary-text-color" />
            </v-btn>
          </template>

          <NavMenu id="nav-menu-modal" class="mx-auto" @close-menu="showNavMenu = false" />
        </v-dialog>

        <v-btn
          v-if="route.name === 'CharacterCreationView'"
          id="back-button"
          :title="$t('header.buttons.titles.close')"
          width="48px"
          icon
          @click="routeTo('CharacterBagView')"
        >
          <v-icon :icon="mdiClose" color="primary-text-color" />
        </v-btn>

        <v-toolbar-title id="page-header" class="pl-4" color="global-dark">
          {{ currentPageTitle }}
        </v-toolbar-title>
      </div>

      <v-spacer />

      <div id="header-center" class="d-flex justify-center align-center w-100">
        <v-btn
          id="header-logo-button"
          :class="{ 'unclickable-button': route.name === 'LoginView' }"
          :title="$t('header.buttons.titles.logo')"
          width="48px"
          icon
          @click="routeTo('CharacterBagView')"
        >
          <BagLogoIcon id="header-bag-logo-icon" />
        </v-btn>
      </div>

      <v-spacer />

      <div v-if="route.name !== 'LoginView'" id="header-right">
        <!-- <v-btn
          id="header-logout-button"
          :title="$t('header.buttons.titles.logout')"
          @click="logout"
        >
          {{ $t('header.buttons.logout') }}
        </v-btn> -->
      </div>
    </v-toolbar>
  </div>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#header {
  ::v-deep(.v-btn),
  ::v-deep(.v-btn--icon) {
    background: var(--primary-color);
  }

  #header-left {
    z-index: 1;

    #page-header {
      font-size: 24px;
    }
  }

  #header-center {
    position: absolute;

    $logo-size: 32px;
    #header-bag-logo-icon {
      stroke: var(--primary-text-color);
      stroke-width: 2px;
      height: $logo-size;
      width: $logo-size;
    }
  }
}

#nav-menu-modal {
  height: 60vh;
  width: 80vw;
}

@media (max-width: $phone) {
  #page-header {
    font-size: 20px !important;
    padding-left: 8px !important;
    max-width: 100px;
  }
}
</style>
