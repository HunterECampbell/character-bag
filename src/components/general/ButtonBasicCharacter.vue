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
    :title="props.basicCharacter.name || $t('character_bag.no_name')"
    size="200px"
  >
    <h1 class="basic-character-name ma-0" :class="{ 'no-name': !props.basicCharacter.name }">
      {{ props.basicCharacter.name || $t('character_bag.no_name') }}
    </h1>
    <p class="basic-character-race-and-class mb-0 mt-1">
      {{ props.basicCharacter.race || $t('character_bag.no_race') }} |
      {{ props.basicCharacter.characterClass || $t('character_bag.no_class') }}
    </p>
  </my-button>
</template>

<style lang="scss" scoped>
.button-basic-character {
  color: $primary-text;
  overflow-wrap: break-word;

  .basic-character-name {
    font-size: 24px;
  }
  .no-name {
    font-size: 14px;
  }

  .basic-character-race-and-class {
    font-size: 14px;
  }
}
</style>
