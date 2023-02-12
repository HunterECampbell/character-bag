<script lang="ts" setup>
import MyButton from './MyButton.vue';
import MyCard from './MyCard.vue';

const emit = defineEmits(['cancel-click', 'click-outside', 'finish-click']);
const props = defineProps<{
  finishButtonLabel: string;
  disableFinishButton?: boolean;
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
const emitFinishClick = (): void => {
  emit('finish-click');
};
</script>

<template>
  <div class="my-modal flex-center-column">
    <my-card
      v-click-outside="emitClickOutside"
      class="my-modal-card px-4 py-8 flex flex-column"
      :size="props.size"
      :height="props.height"
      :width="props.width"
    >
      <slot />

      <div class="my-modal-footer mt-8 flex justify-end align-end">
        <my-button
          class="my-modal-cancel-button mr-4"
          height="48px"
          width="200px"
          :title="$t('general.buttons.cancel')"
          @click="emitCancelClick"
        >
          {{ $t('general.buttons.cancel') }}
        </my-button>
        <my-button
          class="my-modal-finish-button"
          height="48px"
          width="200px"
          :title="props.finishButtonLabel"
          :disabled="props.disableFinishButton"
          @click="emitFinishClick"
        >
          {{ props.finishButtonLabel }}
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
    overflow: auto;

    .my-modal-footer {
      flex-grow: 1;
    }
  }
}
</style>
