<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import HeaderTabs from '@/components/general/HeaderTabs.vue';
import SpellLevelLibrary from '@/components/spellLibrary/SpellLevelLibrary.vue';

import type { SpellLevel, Tab } from '@/global-types';

const { t } = useI18n();

type TabIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

const currentTabIndex = ref(0);
const screenSize = ref(0);
const spellLevels: SpellLevel[] = [
  'cantrip',
  'level1',
  'level2',
  'level3',
  'level4',
  'level5',
  'level6',
  'level7',
  'level8',
  'level9',
];
const tabs: Tab[] = [
  { tabName: t('spell_library.buttons.cantrips'), tabIndex: 0 },
  { tabName: t('spell_library.buttons.level_1'), tabIndex: 1 },
  { tabName: t('spell_library.buttons.level_2'), tabIndex: 2 },
  { tabName: t('spell_library.buttons.level_3'), tabIndex: 3 },
  { tabName: t('spell_library.buttons.level_4'), tabIndex: 4 },
  { tabName: t('spell_library.buttons.level_5'), tabIndex: 5 },
  { tabName: t('spell_library.buttons.level_6'), tabIndex: 6 },
  { tabName: t('spell_library.buttons.level_7'), tabIndex: 7 },
  { tabName: t('spell_library.buttons.level_8'), tabIndex: 8 },
  { tabName: t('spell_library.buttons.level_9'), tabIndex: 9 },
];

onMounted((): void => {
  screenSize.value = window.innerWidth;
});

const updateTabIndexes = (newIndex: TabIndex): void => {
  currentTabIndex.value = newIndex;
};
</script>

<template>
  <div id="spell-library-page" class="px-8 pb-2 d-flex flex-column">
    <div
      v-if="screenSize > 450"
      id="spell-library-header"
      class="py-4 d-flex justify-center align-center"
    >
      <HeaderTabs :tabs="tabs" :currentTabIndex="currentTabIndex" @tab-change="updateTabIndexes" />
    </div>

    <div
      id="spell-library-body"
      class="overflow-hidden d-flex align-center flex-grow-1 elevation-4 rounded-xl"
    >
      <v-carousel v-model="currentTabIndex" class="rounded-xl" height="100%" color="primary">
        <v-carousel-item v-for="(spellLevel, index) in spellLevels" :key="index">
          <SpellLevelLibrary :key="index" :spellLevel="spellLevel" />
        </v-carousel-item>
      </v-carousel>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#spell-library-body {
  height: 80vh;

  ::v-deep(.v-window__controls .v-btn) {
    background: var(--primary-color);

    &:first-child {
      margin-left: 16px;
    }
    &:last-child {
      margin-right: 16px;
    }
  }

  ::v-deep(.v-carousel__controls) {
    width: none;
    padding: 0 12px;
  }
}

@media (max-width: $phone) {
  #spell-library-page {
    padding: 8px !important;

    #spell-library-body {
      margin-top: 24px;
    }
  }
}
</style>
