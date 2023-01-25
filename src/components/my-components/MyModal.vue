<script lang="ts" setup>
import MyButton from './MyButton.vue';
import MyCard from './MyCard.vue';

const emit = defineEmits(['cancel-click', 'click-outside']);
const props = defineProps<{
  height?: string;
  size?: string;
  width?: string;
}>();

const emitCancelClick = (): void => {
  emit('cancel-click');
};
const emitClickOutside = (): void => {
  emit('click-outside');
};
</script>

<template>
  <div class="my-modal flex-center-column">
    <my-card
      v-click-outside="emitClickOutside"
      class="my-modal-card px-4 py-8"
      :size="props.size"
      :height="props.height"
      :width="props.width"
    >
      <slot />

      <div class="my-modal-footer mt-8 flex justify-end">
        <my-button class="my-modal-cancel-button" width="200px" @click="emitCancelClick">
          {{ $t('general.buttons.cancel') }}
        </my-button>
      </div>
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

  .my-modal-card {
    border: solid 4px $primary;
  }
}
</style>
