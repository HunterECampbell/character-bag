<script lang="ts" setup>
const emit = defineEmits(['blur', 'input', 'update:model-value']);
const props = defineProps<{
  name: string;
  modelValue?: string;
  value?: string;
}>();

const emitBlur = (): void => {
  emit('blur');
};
const handleInput = (e: Event): void => {
  emit('input', (e.target as HTMLInputElement).value);
  emit('update:model-value', (e.target as HTMLInputElement).value);
};
</script>

<template>
  <div class="my-textarea-area width-100-percent flex flex-column">
    <textarea
      :id="`my-textarea-${props.name}`"
      class="my-textarea px-3 py-1 rounded-sm overflow"
      wrap="hard"
      :value="modelValue ?? value"
      :title="props.name"
      @input="handleInput"
      @blur="emitBlur"
    />
    <label :for="`my-textarea-${props.name}`" class="my-textarea-label">{{ props.name }}</label>
  </div>
</template>

<style lang="scss" scoped>
.my-textarea-area {
  text-align: left;

  .my-textarea-label {
    @extend .transition;

    order: 1;
  }

  .my-textarea {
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
    transition: border 0.3s linear;
    color: $primary-text;
    background: $primary-background;
    margin-top: 2px;
    resize: vertical;
    height: 200px;
  }
}
</style>
