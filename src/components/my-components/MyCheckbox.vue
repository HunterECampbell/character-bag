<script lang="ts" setup>
import { ref } from 'vue';

const emit = defineEmits(['change']);
const props = defineProps<{
  title: string;
}>();

const checked = ref(false);

const emitChange = (): void => {
  emit('change', checked.value);
};
</script>

<template>
  <div class="my-checkbox-area flex align-center">
    <input
      :id="props.title"
      v-model="checked"
      class="my-checkbox rounded-sm cursor-hover"
      type="checkbox"
      @change="emitChange"
    />
    <label :for="props.title" class="my-checkbox-label ml-2 cursor-hover">{{ props.title }}</label>
  </div>
</template>

<style lang="scss" scoped>
.my-checkbox-area {
  $checkbox-size: 20px;
  .my-checkbox {
    &:checked {
      &:after {
        content: '\2714';
        display: block;
        text-align: center;
        margin-top: -2px;
      }

      background: $primary;
    }

    max-height: $checkbox-size;
    max-width: $checkbox-size;
    min-height: $checkbox-size;
    min-width: $checkbox-size;
    appearance: none;
    border: solid 3px $primary;
    transition-duration: 0.2s;
  }

  .my-checkbox-label {
    font-size: 18px;
  }
}
</style>
