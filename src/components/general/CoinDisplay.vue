<script lang="ts" setup>
import { useCoinsStore } from '@/stores/character/coins/coins.store';
import type { CoinDisplayData } from '@/types';

import MyInput from '../my-components/MyInput.vue';

const emit = defineEmits(['blur', 'input-update']);
const props = withDefaults(
  defineProps<{
    coinData: CoinDisplayData;
    min?: string | undefined;
    useStoreValues?: boolean;
  }>(),
  {
    min: undefined,
    useStoreValues: true,
  },
);

const coinsStore = useCoinsStore();

const emitBlur = (): void => {
  emit('blur');
};
const emitInputUpdate = (value: string): void => {
  emit('input-update', { id: props.coinData.id, value });
};
</script>

<template>
  <div class="coin-display rounded-sm">
    <h2 class="coin-name mb-0 mt-2">{{ props.coinData.name }}</h2>
    <p class="coin-abbreviation sub-text mt-1 mb-2">({{ props.coinData.abbreviation }})</p>

    <component :is="props.coinData.icon" class="coin-icon px-4" />

    <my-input
      :value="useStoreValues ? coinsStore[props.coinData.id as keyof typeof coinsStore].toString() : coinData.value.toString()"
      class="coin-input"
      type="number"
      :min="props.min"
      :title="props.coinData.name"
      large
      @blur="emitBlur"
      @input="emitInputUpdate"
    />
  </div>
</template>

<style lang="scss" scoped>
$coin-size: 240px;
.coin-display {
  max-height: $coin-size;
  max-width: $coin-size;
  min-height: $coin-size;
  min-width: $coin-size;
  background: $secondary-background;
  border: solid 5px $primary-background;

  .sub-text {
    font-size: 12px;
  }

  .coin-icon {
    fill: $primary-text;
    height: 105px;
    padding: 4px 0;
  }

  .coin-input {
    margin: 4px auto 0 auto;
    width: 175px;

    ::v-deep(.my-input) {
      text-align: center;
      padding-left: 27px;
    }
  }
}

@media (max-width: $tablet) {
  ::v-deep(.my-input) {
    padding-left: 14px !important;
  }
}

@media (max-height: $tablet) {
  ::v-deep(.my-input) {
    padding-left: 14px !important;
  }
}
</style>
