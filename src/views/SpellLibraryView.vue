<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { mdiChevronLeft, mdiChevronRight } from '@mdi/js';

import SpellLevelLibrary from '@/components/spellLibrary/SpellLevelLibrary.vue';

const chevronIconSize = '32px';
const currentTabIndex = ref(0);
const dotButtonSize = '16px';
const previousTabIndex = ref(0);
const screenSize = ref(0);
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

const decrementTabIndex = () => {
  previousTabIndex.value = currentTabIndex.value;
  currentTabIndex.value--;
};
const incrementTabIndex = () => {
  previousTabIndex.value = currentTabIndex.value;
  currentTabIndex.value++;
};
const updateTabIndexes = (newIndex: number) => {
  previousTabIndex.value = currentTabIndex.value;
  currentTabIndex.value = newIndex;
};
</script>

<template>
  <div id="spell-library-page" class="overflow-auto px-8 px-sm-2 d-flex flex-column flex-grow-1">
    <div
      v-if="screenSize > 450"
      id="spell-library-header"
      class="h-10 d-flex justify-center align-center"
    >
      <section id="tabs-area" class="mt-2 d-flex justify-center align-center flex-wrap">
        <div v-for="tab in tabs" :key="tab.nameValue">
          <v-btn
            :id="`${tab.nameValue}-section-button`"
            class="tab-button ma-2 mt-sm-0 py-1 px-2"
            :class="{ 'active-tab': currentTabIndex === tab.tabIndex }"
            :title="$t(`spell_library.buttons.titles.${tab.nameValue}`)"
            :elevation="currentTabIndex === tab.tabIndex ? 4 : 0"
            @click="updateTabIndexes(tab.tabIndex)"
          >
            {{ $t(`spell_library.buttons.${tab.nameValue}`) }}
          </v-btn>

          <v-icon
            v-if="tab.tabIndex !== tabs.length - 1"
            class="next-icon my-2 mt-sm-0"
            :icon="mdiChevronRight"
            :size="chevronIconSize"
            color="global-dark"
          />
        </div>
      </section>
    </div>

    <div id="spell-library-body" class="h-100 mt-n4 overflow-hidden d-flex align-center">
      <transition-group
        id="library-transition-area"
        class="h-95 w-100"
        :name="previousTabIndex < currentTabIndex ? 'slide-left' : 'slide-right'"
      >
        <SpellLevelLibrary v-show="currentTabIndex === 0" key="0" spellLevel="cantrips" />
        <SpellLevelLibrary v-show="currentTabIndex === 1" key="1" spellLevel="level1" />
        <SpellLevelLibrary v-show="currentTabIndex === 2" key="2" spellLevel="level2" />
        <SpellLevelLibrary v-show="currentTabIndex === 3" key="3" spellLevel="level3" />
        <SpellLevelLibrary v-show="currentTabIndex === 4" key="4" spellLevel="level4" />
        <SpellLevelLibrary v-show="currentTabIndex === 5" key="5" spellLevel="level5" />
        <SpellLevelLibrary v-show="currentTabIndex === 6" key="6" spellLevel="level6" />
        <SpellLevelLibrary v-show="currentTabIndex === 7" key="7" spellLevel="level7" />
        <SpellLevelLibrary v-show="currentTabIndex === 8" key="8" spellLevel="level8" />
        <SpellLevelLibrary v-show="currentTabIndex === 9" key="9" spellLevel="level9" />
      </transition-group>
    </div>

    <div id="spell-library-footer" class="h-20">
      <v-card
        id="dot-buttons-area"
        class="py-4 mx-auto d-flex justify-center align-center"
        color="global-white"
      >
        <div id="previous-section-area" class="pr-4 pr-sm-2">
          <v-btn
            id="previous-section-button"
            :class="{ 'disabled-section-button': currentTabIndex === 0 }"
            :title="$t('spell_library.buttons.titles.previous')"
            elevation="0"
            color="primary"
            :height="chevronIconSize"
            :width="chevronIconSize"
            icon
            @click="decrementTabIndex"
          >
            <v-icon
              :icon="mdiChevronLeft"
              :color="currentTabIndex === 0 ? 'global-dark' : 'primary-text-color'"
              :size="chevronIconSize"
            />
          </v-btn>
        </div>

        <v-btn
          v-for="tab in tabs"
          :id="`${tab.nameValue}-dot-button`"
          :key="tab.nameValue"
          class="dot-button mx-1"
          :class="{ 'active-dot-button': currentTabIndex === tab.tabIndex }"
          :title="`${$t(`spell_library.buttons.${tab.nameValue}`)} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          :height="dotButtonSize"
          :width="dotButtonSize"
          color="disabled"
          icon
          @click="updateTabIndexes(tab.tabIndex)"
        />

        <div id="next-section-area" class="pl-4 pl-sm-2">
          <v-btn
            id="next-section-button"
            :class="{ 'disabled-section-button': currentTabIndex === 9 }"
            elevation="0"
            color="primary"
            :height="chevronIconSize"
            :width="chevronIconSize"
            icon
            @click="incrementTabIndex"
          >
            <v-icon
              :icon="mdiChevronRight"
              :color="currentTabIndex === 9 ? 'global-dark' : 'primary-text-color'"
              :size="chevronIconSize"
            />
          </v-btn>
        </div>
      </v-card>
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
  }

  ::v-deep(.v-btn__content) {
    color: $global-dark;
  }
}
.active-tab {
  background: var(--primary-color);
  color: var(--primary-text-color);
}

#library-transition-area {
  margin-top: 85px;
  display: grid;

  div {
    grid-column: 1;
    grid-row: 1;
    padding: 0 16px;
    height: 65vh;
  }
}

// These classes are used in an animation state
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-left-enter-active,
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-left-leave-active,
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-right-enter-active,
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-right-leave-active {
  transition: 0.3s;
}
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-left-enter {
  transform: translate(100%, 0);
}
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-left-leave-to {
  transform: translate(-100%, 0);
}
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-right-enter {
  transform: translate(-100%, 0);
}
// eslint-disable-next-line vue-scoped-css/no-unused-selector
.slide-right-leave-to {
  transform: translate(100%, 0);
}

#dot-buttons-area {
  width: 500px;

  .dot-button:hover {
    background: var(--primary-color) !important;
  }
  .active-dot-button {
    background: var(--primary-color) !important;
  }

  .disabled-section-button {
    background: $disabled !important;
    pointer-events: none;
  }
}

@media (max-width: 1500px) {
  .tab-button {
    font-size: 16px;
  }
}

// @media (max-width: $phone) {
//     #spell-library-body {
//       padding-top: 24px;
//     }
// }

@media (max-width: $tablet) {
  .tab-button {
    font-size: 18px;
  }

  #dot-buttons-area {
    width: 370px !important;
  }
}
</style>
