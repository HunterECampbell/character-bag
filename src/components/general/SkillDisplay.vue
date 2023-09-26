<script lang="ts" setup>
import { useSkillsStore } from '@/stores/character/skills/skills.store';
import type { SkillsDisplayData } from '@/types';

import MyInput from '../my-components/MyInput.vue';

const emit = defineEmits(['blur', 'input-update']);
const props = defineProps<{
  skillData: SkillsDisplayData;
}>();

const skillsStore = useSkillsStore();

const emitBlur = (): void => {
  emit('blur');
};
const emitInputUpdate = (value: string): void => {
  emit('input-update', { id: props.skillData.id, value });
};
</script>

<template>
  <div class="skill-display rounded-sm flex-center-column">
    <h2 class="skill-name mb-0 mt-2">{{ props.skillData.name }}</h2>
    <p class="skill-abbreviation sub-text mt-0 mb-2">({{ props.skillData.abbreviation }})</p>

    <div class="skill-input-area mt-n3 flex-center-column">
      <my-input
        :value="skillsStore[props.skillData.id as keyof typeof skillsStore].toString()"
        class="skill-bonus-input"
        type="number"
        min="0"
        max="30"
        :title="props.skillData.name"
        large
        @blur="emitBlur"
        @input="emitInputUpdate"
      />
      <p class="ability-score-bonus subtext mt-1 mb-2">
        {{ $t('character_sheet.skills.bonus') }}: <b>{{ props.skillData.bonus }}</b>
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
$skill-size: 160px;
.skill-display {
  max-height: $skill-size;
  max-width: $skill-size;
  min-height: $skill-size;
  min-width: $skill-size;
  background: $secondary-background;
  border: solid 5px $primary-background;

  .skill-name {
    font-size: 18px;
  }

  .skill-abbreviation {
    font-size: 12px;
  }

  .skill-input-area {
    flex-grow: 1;

    .skill-bonus-input {
      width: 135px;
      margin: 0 auto;

      ::v-deep(.my-input) {
        text-align: center;
        padding-left: 27px;
      }

      ::v-deep(.my-input-label) {
        font-size: 16px;
      }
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
