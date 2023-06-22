<script lang="ts" setup>
import { useCharacterStore } from '@/stores/character/character.store';
import { useDescriptionStore } from '@/stores/character/description/description.store';
import { useI18n } from 'vue-i18n';

import AlignmentDisplay from '@/components/general/AlignmentDisplay.vue';

import alignmentLawfulGoodIconVue from '@/assets/svg-components/alignment-lawful-good-icon.vue';
import alignmentLawfulNeutralIcon from '@/assets/svg-components/alignment-lawful-neutral-icon.vue';
import alignmentLawfulEvilIcon from '@/assets/svg-components/alignment-lawful-evil-icon.vue';
import alignmentNeutralGoodIcon from '@/assets/svg-components/alignment-neutral-good-icon.vue';
import alignmentNeutralIconVue from '@/assets/svg-components/alignment-neutral-icon.vue';
import alignmentNeutralEvilIconVue from '@/assets/svg-components/alignment-neutral-evil-icon.vue';
import alignmentChaoticGoodIconVue from '@/assets/svg-components/alignment-chaotic-good-icon.vue';
import alignmentChaoticNeutralIconVue from '@/assets/svg-components/alignment-chaotic-neutral-icon.vue';
import alignmentChaoticEvilIcon from '@/assets/svg-components/alignment-chaotic-evil-icon.vue';
import type { Alignment, AlignmentDisplayData } from '@/types';

const characterStore = useCharacterStore();
const descriptionStore = useDescriptionStore();
const { t } = useI18n();

const alignmentData: AlignmentDisplayData[] = [
  {
    id: 'lawfulGood',
    name: t('character_sheet.alignment.lawful_good'),
    icon: alignmentLawfulGoodIconVue,
  },
  {
    id: 'lawfulNeutral',
    name: t('character_sheet.alignment.lawful_neutral'),
    icon: alignmentLawfulNeutralIcon,
  },
  {
    id: 'lawfulEvil',
    name: t('character_sheet.alignment.lawful_evil'),
    icon: alignmentLawfulEvilIcon,
  },
  {
    id: 'neutralGood',
    name: t('character_sheet.alignment.neutral_good'),
    icon: alignmentNeutralGoodIcon,
  },
  {
    id: 'neutral',
    name: t('character_sheet.alignment.neutral'),
    icon: alignmentNeutralIconVue,
  },
  {
    id: 'neutralEvil',
    name: t('character_sheet.alignment.neutral_evil'),
    icon: alignmentNeutralEvilIconVue,
  },
  {
    id: 'chaoticGood',
    name: t('character_sheet.alignment.chaotic_good'),
    icon: alignmentChaoticGoodIconVue,
  },
  {
    id: 'chaoticNeutral',
    name: t('character_sheet.alignment.chaotic_neutral'),
    icon: alignmentChaoticNeutralIconVue,
  },
  {
    id: 'chaoticEvil',
    name: t('character_sheet.alignment.chaotic_evil'),
    icon: alignmentChaoticEvilIcon,
  },
];

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const updateAlignment = (value: Alignment): void => {
  descriptionStore.setAlignment(value);
};
</script>

<template>
  <section id="alignment-area" class="flex flex-column align-center">
    <h2 id="alignment-header" class="mb-2">{{ $t('character_sheet.alignment.title') }}</h2>

    <div id="alignments" class="flex flex-wrap justify-center">
      <AlignmentDisplay
        v-for="alignment in alignmentData"
        :key="alignment.id"
        class="ma-2"
        :alignment-data="alignment"
        :selected="descriptionStore.alignment === alignment.id"
        @click="
          updateAlignment($event);
          saveCharacter();
        "
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
#alignment-area {
  #alignments {
    max-width: 225px * 3 + 16px * 6;
  }
}
</style>
