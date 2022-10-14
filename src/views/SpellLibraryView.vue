<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { mdiChevronRight } from '@mdi/js';

import SpellLevelLibrary from '@/components/spellLibrary/SpellLevelLibrary.vue';

const chevronIconSize = '32px';
const currentTabIndex = ref(0);
const previousTabIndex = ref(0);
const screenSize = ref(0);
const spellLevels = [
  'cantrips',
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
const tabs = [
  { nameValue: 'cantrips', tabIndex: 0 },
  { nameValue: 'level_1', tabIndex: 1 },
  { nameValue: 'level_2', tabIndex: 2 },
  { nameValue: 'level_3', tabIndex: 3 },
  { nameValue: 'level_4', tabIndex: 4 },
  { nameValue: 'level_5', tabIndex: 5 },
  { nameValue: 'level_6', tabIndex: 6 },
  { nameValue: 'level_7', tabIndex: 7 },
  { nameValue: 'level_8', tabIndex: 8 },
  { nameValue: 'level_9', tabIndex: 9 },
];

onMounted(() => {
  screenSize.value = window.innerWidth;
});

const updateTabIndexes = (newIndex: number) => {
  previousTabIndex.value = currentTabIndex.value;
  currentTabIndex.value = newIndex;
};
</script>

<template>
  <div id="spell-library-page" class="overflow-auto px-8 pb-2 d-flex flex-column">
    <div
      v-if="screenSize > 450"
      id="spell-library-header"
      class="py-4 d-flex justify-center align-center"
    >
      <section id="tabs-area" class="d-flex justify-center align-center flex-wrap">
        <div v-for="tab in tabs" :key="tab.nameValue">
          <v-btn
            :id="`${tab.nameValue}-section-button`"
            class="tab-button ma-2 py-1 px-2"
            :class="{ 'active-tab': currentTabIndex === tab.tabIndex }"
            :title="$t(`spell_library.buttons.titles.${tab.nameValue}`)"
            :elevation="currentTabIndex === tab.tabIndex ? 4 : 0"
            @click="updateTabIndexes(tab.tabIndex)"
          >
            {{ $t(`spell_library.buttons.${tab.nameValue}`) }}
          </v-btn>

          <v-icon
            v-if="tab.tabIndex !== tabs.length - 1"
            class="next-icon my-2"
            :icon="mdiChevronRight"
            :size="chevronIconSize"
            color="global-dark"
          />
        </div>
      </section>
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
@import '@/styles/index.scss';

.tab-button {
  background: transparent;

  &:hover {
    background: var(--primary-color);
    color: var(--primary-text-color);

    ::v-deep(.v-btn__content) {
      color: var(--primary-text-color);
    }
  }

  ::v-deep(.v-btn__content) {
    color: $global-dark;
  }
}
.active-tab {
  background: var(--primary-color);
  color: var(--primary-text-color);

  ::v-deep(.v-btn__content) {
    color: var(--primary-text-color);
  }
}

#spell-library-body {
  height: 80vh;

  ::v-deep(.v-window__controls .v-btn) {
    background: var(--primary-color);

    &:first-child {
      margin-left: 16px;
    }
    &:last-child {
      margin-right: 24px;
    }
  }

  ::v-deep(.v-carousel__controls) {
    width: none;
    padding: 0 12px;
  }
}

@media (max-width: 1500px) {
  .tab-button {
    font-size: 16px;
  }
}

@media (max-width: $tablet) {
  .tab-button {
    font-size: 18px;
  }
}

@media (max-width: $phone) {
  #spell-library-page {
    padding: 0 8px !important;

    .tab-button,
    .next-icon {
      margin-top: 0 !important;
    }

    #spell-library-body {
      padding-top: 24px;
    }
  }
}
</style>
