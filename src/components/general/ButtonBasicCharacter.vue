<script lang="ts" setup>
import type { BasicCharacter } from '@/types';

import MyButton from '../my-components/MyButton.vue';

const props = defineProps<{
  basicCharacter: BasicCharacter;
}>();
</script>

<template>
  <my-button
    class="button-basic-character"
    :title="`${props.basicCharacter.name} ${$t('general.button')}`"
    size="200px"
  >
    <h1 class="basic-character-name ma-0">{{ props.basicCharacter.name }}</h1>
    <p class="basic-character-race-and-class mb-0 mt-1">
      {{ props.basicCharacter.characterClass }} | {{ props.basicCharacter.race }}
    </p>
  </my-button>
</template>

<style lang="scss" scoped>
.button-basic-character {
  background: $primary;
  color: $primary-text;
  overflow-wrap: break-word;

  .basic-character-name {
    font-size: 24px;
  }

  .basic-character-race-and-class {
    font-size: 14px;
  }
}
</style>
