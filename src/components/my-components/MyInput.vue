<script lang="ts" setup>
import { ref } from 'vue';
import type { InputType } from '@/types';
import type { KeyboardEvent } from 'react';

const emit = defineEmits(['blur', 'input', 'update:model-value']);
const props = defineProps<{
  type: InputType;
  disabled?: boolean;
  large?: boolean;
  max?: string;
  min?: string;
  modelValue?: string;
  name?: string;
  title?: string;
  value?: string;
}>();

const clearIfNumberAndZero = ref(false);
const tabbing = ref(false);

const emitBlur = (e: Event | KeyboardEvent): void => {
  if ((e as KeyboardEvent).key === 'Tab') tabbing.value = true;

  resetClearIfNumberAndZero();
  if (!tabbing.value) {
    emit('blur', (e.target as HTMLInputElement).value);
  }

  setTimeout(() => {
    tabbing.value = false;
  }, 0);
};
const handleInput = (e: Event): void => {
  emit('input', (e.target as HTMLInputElement).value);
  emit('update:model-value', (e.target as HTMLInputElement).value);
};

const resetClearIfNumberAndZero = (): void => {
  clearIfNumberAndZero.value = false;
};
const setClearIfNumberAndZero = (): void => {
  clearIfNumberAndZero.value = props.value === '0' || props.modelValue === '0';
};
</script>

<template>
  <div class="my-input-area width-100-percent flex flex-column" :class="{ 'large-input': large }">
    <input
      :id="`my-input-${props.name}-${props.title}`"
      class="my-input px-3 py-1 rounded-sm transition"
      :class="{ 'number-input': props.type === 'number' }"
      :title="props.title || props.name"
      :type="props.type"
      :value="clearIfNumberAndZero ? '' : props.modelValue || props.value"
      :max="props.max"
      :min="props.min"
      :disabled="props.disabled"
      @focus="setClearIfNumberAndZero"
      @blur="emitBlur"
      @keydown.tab="emitBlur"
      @input="
        handleInput($event);
        resetClearIfNumberAndZero();
      "
    />
    <label :for="`my-input-${props.name}-${props.title}`" class="my-input-label transition">
      {{ props.name }}
    </label>
  </div>
</template>

<style lang="scss" scoped>
.my-input-area {
  text-align: left;

  .my-input-label {
    order: 1;
  }

  .my-input {
    &:disabled {
      @extend .cursor-disabled;
    }

    &:focus {
      border-color: $primary;
    }

    order: 2;
    font-size: 16px;
    outline: none;
    border: solid 3px $primary-background;
    color: $primary-text;
    background: $primary-background;
    margin-top: 2px;
  }
}

.large-input {
  .my-input-label {
    font-size: 24px;
  }

  .my-input {
    font-size: 22px;
  }
}
</style>
