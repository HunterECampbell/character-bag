<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import BagLogoIcon from '@/assets/svg-components/bag-logo-icon.vue';

export interface Props {
  isLoading: boolean;
  loadingText?: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  isLoading: false,
  loadingText: '',
});

const { t } = useI18n();

const calculatedLoadingText = computed((): string => {
  return componentProps.loadingText.trim().length > 0
    ? componentProps.loadingText
    : t('loading.default');
});
</script>

<template>
  <v-overlay
    :modelValue="componentProps.isLoading"
    class="loader-component d-flex justify-center align-center flex-column"
    persistent
  >
    <div class="d-flex justify-center align-center flex-column">
      <BagLogoIcon class="logo-loader" />
      <p class="loading-text">
        {{ calculatedLoadingText }}
      </p>
    </div>
  </v-overlay>
</template>

<style lang="scss" scoped>
$logo-size: 64px;
.logo-loader {
  height: $logo-size;
  width: $logo-size;
  animation: loader 5s infinite forwards;
}

.loading-text {
  font-size: 20px;
  font-weight: bold;
  color: white;
}
</style>
