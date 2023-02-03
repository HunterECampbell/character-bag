<script lang="ts" setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useSkillsStore } from '@/stores/skills/skills.store';
import type { SkillsDisplayData } from '@/types';

import SkillDisplay from '../general/SkillDisplay.vue';

const skillsStore = useSkillsStore();
const { t } = useI18n();

const skillUpdated = ref(0);

const skills: SkillsDisplayData[] = [
  {
    id: 'acrobatics',
    name: t('character_sheet.skills.acrobatics'),
    abbreviation: t('character_sheet.ability_scores.dexterity.abbreviation'),
  },
];

const updateSkill = ({ id, value }: { id: string; value: string }): void => {
  switch (id) {
    case 'acrobatics':
      skillsStore.setAcrobatics(parseInt(value));
      break;
    default:
      break;
  }
};
</script>

<template>
  <section id="skills-area" class="width-100-percent flex-column-center">
    {{ skillsStore }}
    <h1 id="skills-title" class="header my-0">
      {{ $t('character_sheet.skills.title') }}
    </h1>

    <div id="skills-display-area" class="flex-center-row flex-wrap">
      <SkillDisplay
        v-for="skill in skills"
        :key="`${skill.id}-${skillUpdated}`"
        class="ma-4"
        :skill-data="skill"
        @blur="skillUpdated++"
        @input-update="updateSkill"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped></style>
