<script lang="ts" setup>
import { ref } from 'vue';

import {
  CoinCopperIcon,
  CoinElectrumIcon,
  CoinGoldIcon,
  CoinPlatinumIcon,
  CoinSilverIcon,
} from '@/assets/svg-components';

export interface Props {
  coin: 'copper' | 'silver' | 'electrum' | 'gold' | 'platinum';
}
const componentProps = withDefaults(defineProps<Props>(), {});

const emit = defineEmits(['coin-input']);

const displaySize = '275px';
const coinAmount = ref(0);

defineExpose({ coinAmount });

const roundAmount = (): void => {
  coinAmount.value = Math.round(coinAmount.value);
  emit('coin-input', coinAmount.value);
};
</script>

<template>
  <v-card
    class="coin-value-area pa-4 elevation-4 rounded-lg text-center d-flex flex-column justify-center"
    color="primary"
    :height="displaySize"
    :width="displaySize"
  >
    <p class="coin-value-header mt-n2">
      {{ $t(`currencies.${componentProps.coin}_piece`, coinAmount) }}
    </p>
    <p class="coin-value-subheader mt-n3">
      {{ `(${$t(`currencies.abbreviated.${componentProps.coin}`)})` }}
    </p>

    <div class="coin-area pt-2 pb-3 flex-grow-1 d-flex justify-center align-center">
      <CoinCopperIcon v-if="componentProps.coin === 'copper'" class="coin-icon" />
      <CoinSilverIcon v-if="componentProps.coin === 'silver'" class="coin-icon" />
      <CoinElectrumIcon v-if="componentProps.coin === 'electrum'" class="coin-icon" />
      <CoinGoldIcon v-if="componentProps.coin === 'gold'" class="coin-icon" />
      <CoinPlatinumIcon v-if="componentProps.coin === 'platinum'" class="coin-icon" />
    </div>

    <div class="coin-input-area">
      <v-text-field
        v-model="coinAmount"
        class="coin-value-input"
        type="number"
        density="compact"
        variant="solo"
        bgColor="secondary"
        hideDetails
        @input="roundAmount"
      />
    </div>
  </v-card>
</template>

<style lang="scss" scoped>
.coin-value-area {
  .coin-value-header {
    font-size: 32px;
    color: var(--primary-text-color);
  }

  .coin-value-subheader {
    font-size: 24px;
    color: var(--primary-text-color);
  }

  .coin-area {
    $icon-height: 115px;
    ::v-deep(svg) {
      height: $icon-height;
      max-height: $icon-height;
    }

    ::v-deep(path),
    ::v-deep(rect) {
      fill: var(--primary-text-color);
    }
  }

  .coin-input-area {
    .coin-value-input {
      ::v-deep(.v-field__input) {
        font-size: 32px;
        text-align: center;
        padding: 0;

        &::-webkit-outer-spin-button,
        &::-webkit-inner-spin-button {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }
      }
    }
  }
}
</style>
