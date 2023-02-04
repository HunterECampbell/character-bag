<script lang="ts" setup>
import { useAbilityScoresStore } from '@/stores/character/abilityScores/abilityScores.store';
import type { AbilityScoreDisplayData } from '@/types';

import MyInput from '../my-components/MyInput.vue';

const emit = defineEmits(['blur', 'input-update']);
const props = defineProps<{
  abilityScoreData: AbilityScoreDisplayData;
}>();

const abilityScoreStore = useAbilityScoresStore();

const emitBlur = (): void => {
  emit('blur');
};
const emitInputUpdate = (value: string): void => {
  emit('input-update', { id: props.abilityScoreData.id, value });
};
</script>

<template>
  <div class="ability-score-display rounded-sm">
    <h2 class="ability-score-name mb-0 mt-2">{{ props.abilityScoreData.name }}</h2>
    <p class="ability-score-abbreviation sub-text mt-1 mb-2">
      ({{ props.abilityScoreData.abbreviation }})
    </p>

    <component :is="props.abilityScoreData.icon" class="ability-score-icon px-4" />

    <my-input
      :value="abilityScoreStore[props.abilityScoreData.id as keyof typeof abilityScoreStore].toString()"
      class="ability-score-level-input"
      type="number"
      min="0"
      max="30"
      :title="props.abilityScoreData.name"
      large
      @blur="emitBlur"
      @input="emitInputUpdate"
    />
    <p class="ability-score-bonus subtext mt-1 mb-2">
      {{ $t('character_sheet.ability_scores.bonus') }}: <b>{{ props.abilityScoreData.bonus }}</b>
    </p>
  </div>
</template>

<style lang="scss" scoped>
$ability-score-size: 240px;
.ability-score-display {
  max-height: $ability-score-size;
  max-width: $ability-score-size;
  min-height: $ability-score-size;
  min-width: $ability-score-size;
  background: $secondary-background;
  border: solid 5px $primary-background;

  .sub-text {
    font-size: 12px;
  }

  .ability-score-icon {
    fill: $primary-text;
    height: 100px;

    ::v-deep(.cls-1),
    ::v-deep(.cls-2) {
      stroke: $primary-text !important;
    }
  }

  .ability-score-level-input {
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
