<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useUserStore } from '@/stores/user/user.store';
import { ThemeOptions } from '@/types';

import MyCard from '@/components/my-components/MyCard.vue';
import ThemePicker from '@/components/general/ThemePicker.vue';

const { t } = useI18n();
const userStore = useUserStore();

const themes = [
  {
    id: 'ruby',
    name: t('settings.theme.themes.ruby'),
    color: ThemeOptions.Ruby,
  },
  {
    id: 'emerald',
    name: t('settings.theme.themes.emerald'),
    color: ThemeOptions.Emerald,
  },
];
</script>

<template>
  <my-card id="settings-view" class="mb-4" width="80%" height="70%">
    <h1 id="theme-title" class="header mt-6 mb-8">
      {{ $t('settings.theme.title') }}
    </h1>

    <div id="theme-picker-area" class="flex-center-row flex-wrap">
      <ThemePicker
        v-for="theme in themes"
        :id="theme.id"
        :key="theme.id"
        class="ma-4"
        :class="{ selected: userStore.theme === theme.color }"
        :name="theme.name"
        :color="theme.color"
      />
    </div>
  </my-card>
</template>

<style lang="scss" scoped>
#settings-view {
  #ruby {
    ::v-deep(.theme-button) {
      border-color: $ruby;
    }
  }
  #ruby.selected {
    ::v-deep(.theme-button) {
      background: $ruby;
    }
  }

  #emerald {
    ::v-deep(.theme-button) {
      border-color: $emerald;
    }
  }
  #emerald.selected {
    ::v-deep(.theme-button) {
      background: $emerald;
    }
  }
}
</style>
