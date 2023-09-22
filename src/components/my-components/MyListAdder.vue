<script lang="ts" setup>
import { mdiMinus, mdiPlus } from '@mdi/js';
import { ref } from 'vue';

import MyInput from './MyInput.vue';
import SvgIcon from '@jamescoyle/vue-icon';

const props = defineProps<{
  modelValue?: string[];
}>();

const currentList = ref<string[]>(props.modelValue || []);

const addItem = (): void => {
  currentList.value.push('');
};
const removeItem = (index: number): void => {
  currentList.value.splice(index, 1);
};
</script>

<template>
  <div class="my-list-adder">
    <div
      v-for="(item, index) in currentList"
      :key="index"
      class="list-item my-2 flex flex-center-row"
    >
      <MyInput v-model="currentList[index]" class="item-input" type="text" />

      <button
        v-if="currentList.length - 1 === index"
        class="list-button add-button"
        @click="addItem"
      >
        <SvgIcon class="add-icon" type="mdi" :path="mdiPlus" />
      </button>
      <button
        v-if="currentList[0] !== item"
        class="list-button remove-button"
        @click="removeItem(index)"
      >
        <SvgIcon class="remove-icon" type="mdi" :path="mdiMinus" />
      </button>
    </div>

    <div v-if="currentList.length === 0" class="list-item my-2 flex flex-center-row">
      <MyInput v-model="currentList[0]" class="item-input" type="text" />

      <button class="list-button add-button" @click="addItem">
        <SvgIcon class="add-icon" type="mdi" :path="mdiPlus" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.my-list-adder {
  width: 100%;

  .list-button {
    @extend .ml-2;
    @extend .rounded-circle;
    @extend .flex-center-column;

    $size: 32px;

    max-height: $size;
    min-height: $size;
    max-width: $size;
    min-width: $size;
    border: solid 2px $primary;
    background: $secondary-background;

    &:hover {
      @extend .button-hover;

      background: $primary;
    }

    ::v-deep(svg) {
      color: $primary-text;
    }
  }
}
</style>
