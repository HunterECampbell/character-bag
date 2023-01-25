<script lang="ts" setup>
import type { InputType } from '@/types';

const emit = defineEmits(['update:modelValue']);
const props = defineProps<{
  name: string;
  type: InputType;
  autofocus?: boolean;
  disabled?: boolean;
  large?: boolean;
  max?: string;
  min?: string;
  modelValue?: string;
  value?: string;
}>();

const handleInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value);
};
</script>

<template>
  <div class="my-input-area width-100-percent flex flex-column" :class="{ 'large-input': large }">
    <input
      :id="`my-input-${props.name}`"
      class="my-input px-3 py-1 rounded-sm"
      :title="props.name"
      :type="type"
      :value="modelValue ?? value"
      :max="max"
      :min="min"
      :autofocus="autofocus"
      :disabled="disabled"
      @input="handleInput"
    />
    <label :for="`my-input-${props.name}`" class="my-input-label">{{ props.name }}</label>
  </div>
</template>

<style lang="scss" scoped>
.my-input-area {
  text-align: left;

  .my-input-label {
    @extend .transition;

    order: 1;
  }

  .my-input {
    &:disabled {
      @extend .cursor-disabled;
    }

    &:focus {
      border-color: $primary;
    }

    @extend .transition;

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
