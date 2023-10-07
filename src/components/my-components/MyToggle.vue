<script lang="ts" setup>
import { ref, watch } from 'vue';

const emit = defineEmits(['change']);
const props = defineProps<{
  toggledOn: boolean;
  name?: string;
}>();

const toggled = ref(props.toggledOn);

watch(
  () => props.toggledOn,
  () => {
    toggled.value = props.toggledOn;
  },
);

const emitToggle = (event: Event): void => {
  emit('change', (event.target as HTMLInputElement).checked);
};
</script>

<template>
  <div class="my-toggle flex-center-row">
    <label class="switch">
      <input
        :id="`my-toggle-${props.name}`"
        :key="toggled.toString()"
        v-model="toggled"
        type="checkbox"
        @change="emitToggle"
      />
      <span class="slider round"></span>
    </label>
    <label class="toggle-label ml-2">{{ props.name }}</label>
  </div>
</template>

<style lang="scss" scoped>
.switch {
  position: relative;
  display: inline-block;
  width: 52px;
  height: 28px;

  input {
    $size: 0;

    opacity: 0;
    width: $size;
    height: $size;

    &:checked + .slider {
      background-color: $primary;
    }

    &:focus + .slider {
      box-shadow: 0 0 1px $primary;
    }

    &:checked + .slider:before {
      $translate-x: 24px;

      -webkit-transform: translateX($translate-x);
      -ms-transform: translateX($translate-x);
      transform: translateX($translate-x);
    }
  }

  .slider {
    $transition: 0.3s;

    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: $primary-background;
    -webkit-transition: $transition;
    transition: $transition;

    &:before {
      $size: 20px;

      position: absolute;
      content: '';
      height: $size;
      width: $size;
      left: 4px;
      bottom: 4px;
      background-color: $primary-text;
      -webkit-transition: $transition;
      transition: $transition;
    }

    &.round {
      border-radius: 34px;

      &:before {
        border-radius: 50%;
      }
    }
  }
}

.toggle-label {
  font-size: 16px;
}
</style>
