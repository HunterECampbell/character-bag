<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useCharacterStore } from '@/stores/character/character.store';
import { useSkillsStore } from '@/stores/character/skills/skills.store';
import type { SkillsDisplayData } from '@/types';

import SkillDisplay from '../general/SkillDisplay.vue';

const characterStore = useCharacterStore();
const skillsStore = useSkillsStore();
const { t } = useI18n();

const skillUpdated = ref(0);

const skills: SkillsDisplayData[] = [
  {
    id: 'acrobatics',
    name: t('character_sheet.skills.acrobatics'),
    abbreviation: t('character_sheet.ability_scores.dexterity.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.acrobatics)),
  },
  {
    id: 'animalHandling',
    name: t('character_sheet.skills.animal_handling'),
    abbreviation: t('character_sheet.ability_scores.wisdom.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.animalHandling)),
  },
  {
    id: 'arcana',
    name: t('character_sheet.skills.arcana'),
    abbreviation: t('character_sheet.ability_scores.intelligence.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.arcana)),
  },
  {
    id: 'athletics',
    name: t('character_sheet.skills.athletics'),
    abbreviation: t('character_sheet.ability_scores.strength.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.athletics)),
  },
  {
    id: 'deception',
    name: t('character_sheet.skills.deception'),
    abbreviation: t('character_sheet.ability_scores.charisma.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.deception)),
  },
  {
    id: 'history',
    name: t('character_sheet.skills.history'),
    abbreviation: t('character_sheet.ability_scores.intelligence.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.history)),
  },
  {
    id: 'insight',
    name: t('character_sheet.skills.insight'),
    abbreviation: t('character_sheet.ability_scores.wisdom.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.insight)),
  },
  {
    id: 'intimidation',
    name: t('character_sheet.skills.intimidation'),
    abbreviation: t('character_sheet.ability_scores.charisma.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.intimidation)),
  },
  {
    id: 'investigation',
    name: t('character_sheet.skills.investigation'),
    abbreviation: t('character_sheet.ability_scores.intelligence.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.investigation)),
  },
  {
    id: 'medicine',
    name: t('character_sheet.skills.medicine'),
    abbreviation: t('character_sheet.ability_scores.wisdom.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.medicine)),
  },
  {
    id: 'nature',
    name: t('character_sheet.skills.nature'),
    abbreviation: t('character_sheet.ability_scores.intelligence.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.nature)),
  },
  {
    id: 'perception',
    name: t('character_sheet.skills.perception'),
    abbreviation: t('character_sheet.ability_scores.wisdom.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.perception)),
  },
  {
    id: 'performance',
    name: t('character_sheet.skills.performance'),
    abbreviation: t('character_sheet.ability_scores.charisma.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.performance)),
  },
  {
    id: 'persuasion',
    name: t('character_sheet.skills.persuasion'),
    abbreviation: t('character_sheet.ability_scores.charisma.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.persuasion)),
  },
  {
    id: 'religion',
    name: t('character_sheet.skills.religion'),
    abbreviation: t('character_sheet.ability_scores.intelligence.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.religion)),
  },
  {
    id: 'sleightOfHand',
    name: t('character_sheet.skills.sleight_of_hand'),
    abbreviation: t('character_sheet.ability_scores.dexterity.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.sleightOfHand)),
  },
  {
    id: 'stealth',
    name: t('character_sheet.skills.stealth'),
    abbreviation: t('character_sheet.ability_scores.dexterity.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.stealth)),
  },
  {
    id: 'survival',
    name: t('character_sheet.skills.survival'),
    abbreviation: t('character_sheet.ability_scores.wisdom.abbreviation'),
    bonus: computed((): number => skillsStore.calculateSkillBonus(skillsStore.survival)),
  },
];

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const updateSkill = ({ id, value }: { id: string; value: string }): void => {
  switch (id) {
    case 'acrobatics':
      skillsStore.setAcrobatics(parseInt(value));
      break;
    case 'animalHandling':
      skillsStore.setAnimalHandling(parseInt(value));
      break;
    case 'arcana':
      skillsStore.setArcana(parseInt(value));
      break;
    case 'athletics':
      skillsStore.setAthletics(parseInt(value));
      break;
    case 'deception':
      skillsStore.setDeception(parseInt(value));
      break;
    case 'history':
      skillsStore.setHistory(parseInt(value));
      break;
    case 'insight':
      skillsStore.setInsight(parseInt(value));
      break;
    case 'intimidation':
      skillsStore.setIntimidation(parseInt(value));
      break;
    case 'investigation':
      skillsStore.setInvestigation(parseInt(value));
      break;
    case 'medicine':
      skillsStore.setMedicine(parseInt(value));
      break;
    case 'nature':
      skillsStore.setNature(parseInt(value));
      break;
    case 'perception':
      skillsStore.setPerception(parseInt(value));
      break;
    case 'performance':
      skillsStore.setPerformance(parseInt(value));
      break;
    case 'persuasion':
      skillsStore.setPersuasion(parseInt(value));
      break;
    case 'religion':
      skillsStore.setReligion(parseInt(value));
      break;
    case 'sleightOfHand':
      skillsStore.setSleightOfHand(parseInt(value));
      break;
    case 'stealth':
      skillsStore.setStealth(parseInt(value));
      break;
    case 'survival':
      skillsStore.setSurvival(parseInt(value));
      break;
    default:
      break;
  }
};
</script>

<template>
  <section id="skills-area" class="width-100-percent flex-column-center">
    <h1 id="skills-title" class="header my-0">
      {{ $t('character_sheet.skills.title') }}
    </h1>

    <div id="skills-display-area" class="flex-center-row flex-wrap">
      <SkillDisplay
        v-for="skill in skills"
        :key="`${skill.id}-${skillUpdated}`"
        class="ma-3"
        :skill-data="skill"
        @blur="
          skillUpdated++;
          saveCharacter();
        "
        @input-update="updateSkill"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
#skills-area {
  #skills-display-area {
    // 170px is SkillDisplay size, 12px is x margin
    max-width: calc(170px * 6 + 12px * 12);
    margin: 8px auto 0 auto;
  }
}
</style>
