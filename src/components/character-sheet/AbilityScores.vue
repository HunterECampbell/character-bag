<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useAbilityScoresStore } from '@/stores/character/abilityScores/abilityScores.store';
import { useCharacterStore } from '@/stores/character/character.store';
import type { AbilityScoreDisplayData } from '@/types';

import AbilityScoreDisplay from '../general/AbilityScoreDisplay.vue';

import statsStrengthIcon from '@/assets/svg-components/stats-strength-icon.vue';
import statsDexterityIcon from '@/assets/svg-components/stats-dexterity-icon.vue';
import statsConstitutionIcon from '@/assets/svg-components/stats-constitution-icon.vue';
import statsIntelligenceIcon from '@/assets/svg-components/stats-intelligence-icon.vue';
import statsWisdomIcon from '@/assets/svg-components/stats-wisdom-icon.vue';
import statsCharismaIcon from '@/assets/svg-components/stats-charisma-icon.vue';

const abilityScoresStore = useAbilityScoresStore();
const characterStore = useCharacterStore();
const { t } = useI18n();

const abilityUpdated = ref(0);

const abilityScores: AbilityScoreDisplayData[] = [
  {
    id: 'strength',
    name: t('character_sheet.ability_scores.strength.title'),
    abbreviation: t('character_sheet.ability_scores.strength.abbreviation'),
    icon: statsStrengthIcon,
    bonus: computed((): number => {
      return abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.strength);
    }),
  },
  {
    id: 'dexterity',
    name: t('character_sheet.ability_scores.dexterity.title'),
    abbreviation: t('character_sheet.ability_scores.dexterity.abbreviation'),
    icon: statsDexterityIcon,
    bonus: computed((): number => {
      return abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.dexterity);
    }),
  },
  {
    id: 'constitution',
    name: t('character_sheet.ability_scores.constitution.title'),
    abbreviation: t('character_sheet.ability_scores.constitution.abbreviation'),
    icon: statsConstitutionIcon,
    bonus: computed((): number => {
      return abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.constitution);
    }),
  },
  {
    id: 'intelligence',
    name: t('character_sheet.ability_scores.intelligence.title'),
    abbreviation: t('character_sheet.ability_scores.intelligence.abbreviation'),
    icon: statsIntelligenceIcon,
    bonus: computed((): number => {
      return abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.intelligence);
    }),
  },
  {
    id: 'wisdom',
    name: t('character_sheet.ability_scores.wisdom.title'),
    abbreviation: t('character_sheet.ability_scores.wisdom.abbreviation'),
    icon: statsWisdomIcon,
    bonus: computed((): number => {
      return abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.wisdom);
    }),
  },
  {
    id: 'charisma',
    name: t('character_sheet.ability_scores.charisma.title'),
    abbreviation: t('character_sheet.ability_scores.charisma.abbreviation'),
    icon: statsCharismaIcon,
    bonus: computed((): number => {
      return abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.charisma);
    }),
  },
];

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const updateAbilityScore = ({ id, value }: { id: string; value: string }): void => {
  switch (id) {
    case 'strength':
      abilityScoresStore.setStrength(parseInt(value));
      break;
    case 'dexterity':
      abilityScoresStore.setDexterity(parseInt(value));
      break;
    case 'constitution':
      abilityScoresStore.setConstitution(parseInt(value));
      break;
    case 'intelligence':
      abilityScoresStore.setIntelligence(parseInt(value));
      break;
    case 'wisdom':
      abilityScoresStore.setWisdom(parseInt(value));
      break;
    case 'charisma':
      abilityScoresStore.setCharisma(parseInt(value));
      break;
    default:
      break;
  }
};
</script>

<template>
  <section id="ability-scores-area" class="width-100-percent flex-column-center">
    <h1 id="ability-scores-title" class="header my-0">
      {{ $t('character_sheet.ability_scores.title') }}
    </h1>

    <div id="ability-scores-display-area" class="flex-center-row flex-wrap">
      <AbilityScoreDisplay
        v-for="abilityScore in abilityScores"
        :key="`${abilityScore.id}-${abilityUpdated}`"
        class="ma-4"
        :ability-score-data="abilityScore"
        @blur="
          abilityUpdated++;
          saveCharacter();
        "
        @input-update="updateAbilityScore"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
#ability-scores-area {
  #ability-scores-display-area {
    // 250px is AbilityScoreDisplay size, 16px is x margin
    max-width: calc(250px * 3 + 16px * 6);
    margin: 8px auto 0 auto;
  }
}
</style>
