<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

export interface Props {
  isLoading: boolean;
  loadingText?: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  isLoading: false,
  loadingText: '',
});

const { t } = useI18n();

const calculatedLoadingText = computed(() => {
  return componentProps.loadingText.trim().length > 0
    ? componentProps.loadingText
    : t('loading.default');
});
</script>

<template>
  <section v-if="isLoading" class="loader-component">
    <BagLogoIcon class="logo-loader" />
    <p class="loading-text">
      {{ calculatedLoadingText }}
    </p>
  </section>
</template>

<style lang="scss" scoped>
.loader-component {
  height: 100%;
  width: 100%;
  position: absolute;
  z-index: 100;
  background: rgba(black, 0.25);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .logo-loader {
    stroke: white;
    stroke-width: 1.5px;
    height: 64px;
    width: 64px;
    transform-origin: center;
    animation: loader 5s infinite forwards;
  }

  .loading-text {
    font-size: 20px;
  }
}
</style>
