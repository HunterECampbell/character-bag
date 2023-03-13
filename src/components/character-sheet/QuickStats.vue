<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useQuickStatsStore } from '@/stores/character/quickStats/quickStats.store';
import type { ProficiencyBonus } from '@/types';

import MyProgressCircular from '../my-components/MyProgressCircular.vue';

const characterStore = useCharacterStore();
const quickStatsStore = useQuickStatsStore();

const armorClassUpdated = ref(0);
const initiativeUpdated = ref(0);
const speedUpdated = ref(0);

const armorClassComputed = computed({
  get(): string {
    return quickStatsStore.armorClass.toString();
  },
  set(value: string): void {
    quickStatsStore.setArmorClass(parseInt(value));
  },
});
const initiativeComputed = computed({
  get(): string {
    return quickStatsStore.initiative.toString();
  },
  set(value: string): void {
    quickStatsStore.setInitiative(parseInt(value));
  },
});
const proficiencyBonusComputed = computed((): ProficiencyBonus => {
  return quickStatsStore.proficiencyBonus;
});
const speedComputed = computed({
  get(): string {
    return quickStatsStore.speed.toString();
  },
  set(value: string): void {
    quickStatsStore.setSpeed(parseInt(value));
  },
});

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setArmorClass = (value: string): void => {
  armorClassComputed.value = value;
};
const setInitiative = (value: string): void => {
  initiativeComputed.value = value;
};
const setSpeed = (value: string): void => {
  speedComputed.value = value;
};
</script>

<template>
  <section id="quick-stats-area" class="width-100-percent flex-column-center">
    <h1 id="quick-stats-title" class="header my-0">
      {{ $t('character_sheet.quick_stats.title') }}
    </h1>

    <div id="quick-stats-display-area" class="mt-8 flex-center-row flex-wrap">
      <my-progress-circular
        id="armor-class"
        :key="armorClassUpdated"
        class="quick-stat mx-8"
        :label="$t('character_sheet.quick_stats.armor_class')"
        :display-value="armorClassComputed"
        input-type="number"
        min="0"
        max="100"
        use-input
        @blur="
          armorClassUpdated++;
          saveCharacter();
        "
        @input-update="setArmorClass"
      />

      <my-progress-circular
        id="proficiency-bonus"
        class="quick-stat mx-8"
        :label="$t('character_sheet.quick_stats.proficiency_bonus')"
        :display-value="proficiencyBonusComputed"
      />

      <my-progress-circular
        id="initiative"
        :key="initiativeUpdated"
        class="quick-stat mx-8"
        :label="$t('character_sheet.quick_stats.initiative')"
        :display-value="initiativeComputed"
        input-type="number"
        min="0"
        max="100"
        use-input
        @blur="
          initiativeUpdated++;
          saveCharacter();
        "
        @input-update="setInitiative"
      />

      <my-progress-circular
        id="speed"
        :key="speedUpdated"
        class="quick-stat mx-8"
        :label="$t('character_sheet.quick_stats.speed')"
        :display-value="speedComputed"
        input-type="number"
        min="0"
        max="100"
        use-input
        @blur="
          speedUpdated++;
          saveCharacter();
        "
        @input-update="setSpeed"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.quick-stat {
  width: 210px;
}

@media (max-width: $tablet) {
  .quick-stat {
    margin: 16px;
  }
}
</style>
