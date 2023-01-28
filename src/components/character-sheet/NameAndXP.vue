<script lang="ts" setup>
import { computed, ref } from 'vue';
import { XPToLevel } from '@/consts';
import { useCharacterStore } from '@/stores/character/character.store';
import { useNameAndXPStore } from '@/stores/character/nameAndXP/nameAndXP.store';
import type { Level } from '@/types';
import { cleanNumberInput } from '@/utils';

import CharacterSheetExperienceIcon from '@/assets/svg-components/character-sheet-experience-icon.vue';
import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';
import MyInput from '../my-components/MyInput.vue';
import MyModal from '../my-components/MyModal.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';

const characterStore = useCharacterStore();
const nameAndXPStore = useNameAndXPStore();

const showXPModal = ref(false);

const characterClass = computed({
  get(): string {
    return nameAndXPStore.characterClass;
  },
  set(value: string): void {
    nameAndXPStore.setCharacterClass(value);
  },
});
const characterCurrentXP = computed({
  get(): string {
    return nameAndXPStore.currentXP.toString();
  },
  set(value: string): void {
    nameAndXPStore.setCurrentXP(cleanNumberInput(parseInt(value)));
    calculateLevel();
  },
});
const characterLevel = computed({
  get(): Level {
    return nameAndXPStore.level;
  },
  set(value: Level): void {
    nameAndXPStore.setLevel(value);
  },
});
const characterName = computed({
  get(): string {
    return nameAndXPStore.name;
  },
  set(value: string): void {
    nameAndXPStore.setName(value);
  },
});
const characterNextLevelXP = computed({
  get(): string {
    return nameAndXPStore.nextLevelXP.toString();
  },
  set(value: string): void {
    nameAndXPStore.setNextLevelXP(parseInt(value));
  },
});
const characterRace = computed({
  get(): string {
    return nameAndXPStore.race;
  },
  set(value: string): void {
    nameAndXPStore.setRace(value);
  },
});
const gainedXPComputed = computed({
  get(): string {
    return nameAndXPStore.gainedXP.toString();
  },
  set(value: string): void {
    nameAndXPStore.setGainedXP(parseInt(value));
  },
});

const addXP = (): void => {
  characterStore.currentCharacter.currentXP += parseInt(gainedXPComputed.value);
  gainedXPComputed.value = '0';
  calculateLevel();
  toggleAddXPModal();
};
const calculateLevel = (): void => {
  const currentXP = parseInt(characterCurrentXP.value);
  let level: Level = 1;

  if (currentXP < XPToLevel.Level2) level = 1;
  else if (currentXP < XPToLevel.Level3) level = 2;
  else if (currentXP < XPToLevel.Level4) level = 3;
  else if (currentXP < XPToLevel.Level5) level = 4;
  else if (currentXP < XPToLevel.Level6) level = 5;
  else if (currentXP < XPToLevel.Level7) level = 6;
  else if (currentXP < XPToLevel.Level8) level = 7;
  else if (currentXP < XPToLevel.Level9) level = 8;
  else if (currentXP < XPToLevel.Level10) level = 9;
  else if (currentXP < XPToLevel.Level11) level = 10;
  else if (currentXP < XPToLevel.Level12) level = 11;
  else if (currentXP < XPToLevel.Level13) level = 12;
  else if (currentXP < XPToLevel.Level14) level = 13;
  else if (currentXP < XPToLevel.Level15) level = 14;
  else if (currentXP < XPToLevel.Level16) level = 15;
  else if (currentXP < XPToLevel.Level17) level = 16;
  else if (currentXP < XPToLevel.Level18) level = 17;
  else if (currentXP < XPToLevel.Level19) level = 18;
  else if (currentXP < XPToLevel.Level20) level = 19;
  else if (currentXP >= XPToLevel.Level20) level = 20;

  characterNextLevelXP.value = XPToLevel[`Level${level + 1}` as keyof typeof XPToLevel].toString();
  characterLevel.value = level;
  characterStore.currentCharacter.remainingHitDice = level;
};
const cancelGainedXP = (): void => {
  gainedXPComputed.value = '0';
  toggleAddXPModal();
};
const toggleAddXPModal = (): void => {
  showXPModal.value = !showXPModal.value;

  if (showXPModal.value) {
    setTimeout(() => {
      const ele = document.getElementById('add-xp-input');
      (ele?.firstChild as HTMLElement)?.focus();
    }, 0);
  }
};
</script>

<template>
  <section id="name-and-xp-area" class="width-100-percent flex-column-center">
    {{ characterStore.currentCharacter }}
    <my-input
      id="character-name-input"
      v-model="characterName"
      type="text"
      :name="$t('character_sheet.name_and_xp.name')"
      large
    />

    <div id="race-and-class-area" class="mt-4 flex">
      <my-input
        id="character-race-input"
        v-model="characterRace"
        class="pr-2"
        type="text"
        :name="$t('character_sheet.name_and_xp.race')"
      />
      <my-input
        id="character-class-input"
        v-model="characterClass"
        class="pl-2"
        type="text"
        :name="$t('character_sheet.name_and_xp.class')"
      />
    </div>

    <div id="xp-area" class="mt-8 flex-center-column">
      <my-progress-circular
        :label="$t('character_sheet.name_and_xp.level')"
        :progress="nameAndXPStore.XPProgress"
        :display-value="characterLevel"
      />

      <my-button-icon-with-label
        id="add-xp-button"
        class="mb-6 mt-8"
        :label="$t('character_sheet.name_and_xp.buttons.add_xp')"
        @click="toggleAddXPModal"
      >
        <CharacterSheetExperienceIcon />
      </my-button-icon-with-label>

      <div id="current-and-remaining-xp-area" class="width-100-percent flex">
        <my-input
          id="current-xp-input"
          v-model="characterCurrentXP"
          :class="{ 'pr-2': characterLevel < 20 }"
          type="number"
          min="0"
          :name="$t('character_sheet.name_and_xp.current_xp')"
        />
        <my-input
          v-if="characterLevel < 20"
          id="xp-to-level-input"
          :value="nameAndXPStore.XPRemainingToNextLevel.toString()"
          class="pl-2"
          type="number"
          :name="$t('character_sheet.name_and_xp.xp_to_level')"
          disabled
        />
      </div>
    </div>

    <my-modal
      v-if="showXPModal"
      id="add-xp-modal"
      width="80%"
      :finish-button-label="$t('character_sheet.name_and_xp.add_xp_modal.buttons.add')"
      @click-outside="cancelGainedXP"
      @cancel-click="cancelGainedXP"
      @finish-click="addXP"
    >
      <CharacterSheetExperienceIcon />
      <h1 id="add-xp-modal-title" class="ma-0">
        {{ $t('character_sheet.name_and_xp.add_xp_modal.title') }}
      </h1>
      <my-input
        id="add-xp-input"
        v-model="gainedXPComputed"
        class="mt-8"
        type="number"
        :name="$t('character_sheet.name_and_xp.add_xp_modal.experience_gained')"
        min="0"
        large
        @keyup.esc="cancelGainedXP"
        @keyup.enter="addXP"
      />
    </my-modal>
  </section>
</template>

<style lang="scss" scoped>
#add-xp-button {
  ::v-deep(.button-label) {
    margin-bottom: 10px;
  }
}

#add-xp-modal {
  position: absolute;
  top: 0;
  left: 0;

  #add-xp-modal-title {
    font-size: 40px;
  }
}
</style>
