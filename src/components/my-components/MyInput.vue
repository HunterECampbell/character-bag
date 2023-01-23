<script lang="ts" setup>
const props = defineProps<{
  name: string;
  type: 'text' | 'number';
  large?: boolean;
  modelValue?: string;
}>();
const emit = defineEmits(['update:modelValue']);

const handleInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value);
};
</script>

<template>
  <div class="my-input-area width-100-percent flex flex-column" :class="{ 'large-input': large }">
    <label :for="`my-input-${props.name}`" class="my-input-label">{{ props.name }}</label>
    <input
      :id="`my-input-${props.name}`"
      class="my-input px-3 py-1 rounded-sm"
      :title="props.name"
      :type="type"
      :value="modelValue"
      @input="handleInput"
    />
  </div>
</template>

<style lang="scss" scoped>
.my-input-area {
  text-align: left;

  .my-input {
    &:focus {
      border-color: $primary;
    }

    @extend .transition;

    font-size: 16px;
    outline: none;
    border: solid 2px #cccccc;
    color: $primary-text;
    background: $primary-background;
  }
}

.large-input {
  .my-input-label {
    font-size: 20px;
  }

  .my-input {
    font-size: 18px;
  }
}
</style>
