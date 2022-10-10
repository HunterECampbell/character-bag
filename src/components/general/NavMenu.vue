<script lang="ts" setup>
import { useRoute, useRouter } from 'vue-router';
import { mdiClose, mdiCogOutline } from '@mdi/js';
import {
  BagLogoIcon,
  NavMenuArmorIcon,
  NavMenuDefeatedCreaturesIcon,
  NavMenuFeaturesAndTraitsIcon,
  NavMenuInventoryIcon,
  NavMenuJournalIcon,
  NavMenuNotesIcon,
  NavMenuSpellLibraryIcon,
  NavMenuSpellsIcon,
  NavMenuStatsIcon,
  NavMenuTreasureIcon,
  NavMenuWeaponsIcon,
} from '@/assets/svg-components';

const emit = defineEmits(['close-menu']);
const navBtnSize = '225px';
const route = useRoute();
const router = useRouter();

const closeMenu = () => {
  emit('close-menu');
};
const routeTo = (routeName: string) => {
  closeMenu();
  if (route.name !== routeName) router.push({ name: routeName });
  else closeMenu();
};
</script>

<template>
  <!-- <section id="nav-menu-component" v-on-clickaway="closeMenu" class="card"> -->
  <v-card id="nav-menu-component" color="global-white">
    <div id="nav-header-area" class="px-6 py-4 d-flex justify-center">
      <v-card-title id="navigation-header" class="px-0">
        {{ $t('header.nav_accessibility.character_apps') }}
      </v-card-title>

      <v-spacer />

      <v-btn
        class="close-modal-button elevation-0"
        :title="$t('header.nav_accessibility.close')"
        color="primary"
        icon
        @click="closeMenu"
      >
        <v-icon :icon="mdiClose" />
      </v-btn>
    </div>

    <div
      id="nav-buttons-area"
      class="pb-6 overflow-auto d-flex justify-center align-center flex-wrap"
    >
      <v-btn
        id="character-bag-button"
        class="nav-button"
        :class="{ active: $route.name === 'CharacterBagView' }"
        :title="$t('header.nav_accessibility.character_bag')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('CharacterBagView')"
      >
        <BagLogoIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.character_bag') }}
        </p>
      </v-btn>

      <v-btn
        id="stats-button"
        class="nav-button"
        :class="{ active: $route.name === 'StatsView' }"
        :title="$t('header.nav_accessibility.stats')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('StatsView')"
      >
        <NavMenuStatsIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.stats') }}
        </p>
      </v-btn>

      <v-btn
        id="features-and-traits-button"
        class="nav-button"
        :class="{ active: $route.name === 'FeaturesAndTraitsView' }"
        :title="$t('header.nav_accessibility.features_and_traits')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('FeaturesAndTraitsView')"
      >
        <NavMenuFeaturesAndTraitsIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.features_and_traits') }}
        </p>
      </v-btn>

      <v-btn
        id="treasure-button"
        class="nav-button"
        :class="{ active: $route.name === 'TreasureView' }"
        :title="$t('header.nav_accessibility.treasure')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('TreasureView')"
      >
        <NavMenuTreasureIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.treasure') }}
        </p>
      </v-btn>

      <v-btn
        id="inventory-button"
        class="nav-button"
        :class="{ active: $route.name === 'InventoryView' }"
        :title="$t('header.nav_accessibility.inventory')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('InventoryView')"
      >
        <NavMenuInventoryIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.inventory') }}
        </p>
      </v-btn>

      <v-btn
        id="weapons-button"
        class="nav-button"
        :class="{ active: $route.name === 'WeaponsView' }"
        :title="$t('header.nav_accessibility.weapons')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('WeaponsView')"
      >
        <NavMenuWeaponsIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.weapons') }}
        </p>
      </v-btn>

      <v-btn
        id="armor-button"
        class="nav-button"
        :class="{ active: $route.name === 'ArmorView' }"
        :title="$t('header.nav_accessibility.armor')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('ArmorView')"
      >
        <NavMenuArmorIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.armor') }}
        </p>
      </v-btn>

      <v-btn
        id="spells-button"
        class="nav-button"
        :class="{ active: $route.name === 'SpellsView' }"
        :title="$t('header.nav_accessibility.spells')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('SpellsView')"
      >
        <NavMenuSpellsIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.spells') }}
        </p>
      </v-btn>

      <v-btn
        id="spell-library-button"
        class="nav-button"
        :class="{ active: $route.name === 'SpellLibraryView' }"
        :title="$t('header.nav_accessibility.spell_library')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('SpellLibraryView')"
      >
        <NavMenuSpellLibraryIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.spell_library') }}
        </p>
      </v-btn>

      <v-btn
        id="defeated-creatures-button"
        class="nav-button"
        :class="{ active: $route.name === 'DefeatedCreaturesView' }"
        :title="$t('header.nav_accessibility.defeated_creatures')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('DefeatedCreaturesView')"
      >
        <NavMenuDefeatedCreaturesIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.defeated_creatures') }}
        </p>
      </v-btn>

      <v-btn
        id="notes-button"
        class="nav-button"
        :class="{ active: $route.name === 'NotesView' }"
        :title="$t('header.nav_accessibility.notes')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('NotesView')"
      >
        <NavMenuNotesIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.notes') }}
        </p>
      </v-btn>

      <v-btn
        id="journal-button"
        class="nav-button"
        :class="{ active: $route.name === 'JournalView' }"
        :title="$t('header.nav_accessibility.journal')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('JournalView')"
      >
        <NavMenuJournalIcon class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.journal') }}
        </p>
      </v-btn>

      <v-btn
        id="settings-button"
        class="nav-button"
        :class="{ active: $route.name === 'SettingsView' }"
        :title="$t('header.nav_accessibility.settings')"
        :height="navBtnSize"
        :width="navBtnSize"
        color="primary"
        @click="routeTo('SettingsView')"
      >
        <v-icon :icon="mdiCogOutline" class="nav-icon" />
        <p class="icon-title">
          {{ $t('page_titles.settings') }}
        </p>
      </v-btn>
    </div>
  </v-card>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#navigation-header {
  font-size: 32px;
}

::v-deep(.v-btn__content) {
  flex-direction: column;
}

#character-bag-button .nav-icon {
  fill: none;
  stroke: var(--primary-text-color);
}

.nav-button {
  border: solid 5px transparent;
  border-radius: 8px;
  margin: 8px;
  padding: 16px;
  text-align: center;
  display: flex;
  justify-content: center;

  $icon-size: 125px;
  .nav-icon {
    height: $icon-size;
    width: $icon-size;
    margin: 0 auto;
    fill: var(--primary-text-color);
  }

  .icon-title {
    width: 100%;
    margin: 0;
    margin-top: 16px;
    font-size: 16px;
    white-space: nowrap;
  }
}
.active {
  border: solid 5px $global-dark;
}
</style>
