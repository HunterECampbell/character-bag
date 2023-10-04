<script lang="ts" setup>
import { mdiDiceD20 } from '@mdi/js';
import { ref } from 'vue';

import MyButtonIcon from '../my-components/MyButtonIcon.vue';
import SvgIcon from '@jamescoyle/vue-icon';

const showDiceMenu = ref(true); // TODO: Should be false
</script>

<template>
  <div class="dice-roller-display">
    <div v-if="showDiceMenu" class="dice-roller-menu"></div>

    <MyButtonIcon>
      <SvgIcon class="dice-icon" type="mdi" :path="mdiDiceD20" />
    </MyButtonIcon>
  </div>
</template>

<style lang="scss" scoped>
.dice-roller-display {
  position: absolute;
  left: 32px;
  bottom: calc(64px + 16px); // 64px is footer height

  .dice-icon {
    color: $primary-text;
    width: 32px;
  }
}
</style>
