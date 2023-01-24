<script lang="ts" setup>
import MyCard from './MyCard.vue';

const emit = defineEmits(['click-outside']);
const props = defineProps<{
  height?: string;
  size?: string;
  width?: string;
}>();

const emitClickOutside = (): void => {
  emit('click-outside');
};
</script>

<template>
  <div class="my-modal flex-center-column">
    <my-card
      v-click-outside="emitClickOutside"
      :size="props.size"
      :height="props.height"
      :width="props.width"
    >
      <slot />
    </my-card>
  </div>
</template>

<style lang="scss" scoped>
.my-modal {
  height: 100vh;
  width: 100vw;
  position: absolute;
  z-index: 10000;
  background: rgba(black, 0.4);
  backdrop-filter: blur(4px);
}
</style>
