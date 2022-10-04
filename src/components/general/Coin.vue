<template>
  <div class="coin-value-area card">
    <p class="coin-value-header">
      {{ $t(header) }}
    </p>
    <p class="coin-value-subheader">
      {{ `(${subheader})` }}
    </p>

    <div class="coin-area">
      <component :is="`${coin}CoinIcon`" class="coin-icon" />
    </div>

    <div class="coin-input-area">
      <label for="coin-value-input" />
      <input v-model="coinAmount" class="coin-value-input" type="number" @input="roundAmount" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Coin',
  props: {
    coin: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      coinAmount: '0',
      rerender: false,
    };
  },
  computed: {
    header() {
      return this.coinAmount === 1
        ? `currencies.${this.coin}_piece`
        : `currencies.${this.coin}_pieces`;
    },
    subheader() {
      return this.$t(`currencies.abbreviated.${this.coin}`);
    },
  },
  methods: {
    roundAmount() {
      this.coinAmount = Math.round(parseInt(this.coinAmount));
      this.$emit('coinInput', this.coinAmount);
    },
  },
};
</script>

<style lang="scss" scoped>
.coin-value-area {
  height: 250px;
  width: 250px;
  min-height: 250px;
  min-width: 250px;
  max-height: 250px;
  max-width: 250px;
  border-radius: 8px;
  margin: 0 auto;
  margin-top: 32px;
  background: var(--primary-color) !important;
  text-align: center;
  display: flex;
  justify-content: center;

  .coin-value-header {
    font-size: 32px;
    margin: 0;
  }

  .coin-value-subheader {
    font-size: 24px;
    margin: 0;
  }

  .coin-area {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    height: 131px;
    max-height: 131px;

    .coin-icon {
      padding: 8px;
      width: 115px;
      max-width: 115px;

      ::v-deep path,
      ::v-deep rect {
        fill: var(--primary-text-color);
      }
    }
  }

  .coin-input-area {
    display: flex;
    align-items: center;
    width: 100%;

    .coin-value-input {
      width: inherit;
      font-size: 32px;
      padding: 8px;
      margin: 0;
      text-align: center;

      &::-webkit-outer-spin-button,
      &::-webkit-inner-spin-button {
        -webkit-appearance: none;
      }
      &[type='number'] {
        -moz-appearance: textfield;
      }
    }
  }
}
</style>
