<script lang="ts" setup>
import { mdiCheckBold, mdiChevronRight } from '@mdi/js';

import type { Tab } from '@/global-types';

export interface Props {
  currentTabIndex: number;
  tabs: Tab[];
  completedTabs?: Tab[];
}
const componentProps = withDefaults(defineProps<Props>(), {
  completedTabs: (): Tab[] => [],
  currentTabIndex: 0,
});

const emit = defineEmits(['tab-change']);

const tabIsCompleted = (tab: Tab): boolean => {
  return componentProps.completedTabs.map((t) => t.tabIndex).includes(tab.tabIndex);
};
</script>

<template>
  <section id="tabs-area" class="d-flex justify-center align-center flex-wrap">
    <div v-for="tab in componentProps.tabs" :key="tab.tabIndex">
      <v-btn
        :id="`${tab.tabName}-section-button`"
        class="tab-button ma-2 py-1 px-2"
        :class="{
          'active-tab': componentProps.currentTabIndex === tab.tabIndex,
          'completed-tab': tabIsCompleted(tab),
        }"
        :title="`${tab.tabName} ${$t('general_labels.button')}`"
        :elevation="componentProps.currentTabIndex === tab.tabIndex ? 4 : 0"
        :prependIcon="tabIsCompleted(tab) ? mdiCheckBold : ''"
        @click="emit('tab-change', tab.tabIndex as number)"
      >
        {{ tab.tabName }}
      </v-btn>

      <v-icon
        v-if="tab.tabIndex !== componentProps.tabs.length - 1"
        class="next-icon my-2"
        :icon="mdiChevronRight"
        size="32px"
        color="global-dark"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
$tab-btn-border-size: 3px;
.tab-button {
  background: transparent;
  border: solid $tab-btn-border-size transparent;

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
.completed-tab:not(.active-tab):not(:hover) {
  background: white;
  border: solid $tab-btn-border-size $success;

  ::v-deep(.v-btn__content) {
    color: $success;
  }

  ::v-deep(.v-icon__svg) {
    fill: $success;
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
  .tab-button,
  .next-icon {
    margin-top: 0 !important;
  }
}
</style>
