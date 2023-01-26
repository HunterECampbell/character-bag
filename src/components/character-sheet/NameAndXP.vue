<script lang="ts" setup>
import { computed, ref } from 'vue';
import { XPToLevel } from '@/consts';
import { useCharacterStore } from '@/stores/character/character.store';
import type { Level } from '@/types';
import { cleanNumberInput } from '@/utils';

import CharacterSheetExperienceIcon from '@/assets/svg-components/character-sheet-experience-icon.vue';
import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';
import MyInput from '../my-components/MyInput.vue';
import MyModal from '../my-components/MyModal.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';

const characterStore = useCharacterStore();

const gainedXP = ref('0');
const showXPModal = ref(false);

const characterClass = computed({
  get(): string {
    return characterStore.currentCharacter.characterClass;
  },
  set(value: string): void {
    characterStore.currentCharacter.characterClass = value;
  },
});
const characterCurrentXP = computed({
  get(): string {
    return characterStore.currentCharacter.currentXP.toString();
  },
  set(value: string): void {
    characterStore.currentCharacter.currentXP = cleanNumberInput(parseInt(value));
    calculateLevel();
  },
});
const characterLevel = computed({
  get(): Level {
    return characterStore.currentCharacter.level;
  },
  set(value: Level): void {
    characterStore.currentCharacter.level = value;
  },
});
const characterName = computed({
  get(): string {
    return characterStore.currentCharacter.name;
  },
  set(value: string): void {
    characterStore.currentCharacter.name = value;
  },
});
const characterNextLevelXP = computed({
  get(): string {
    return characterStore.currentCharacter.nextLevelXP.toString();
  },
  set(value: string): void {
    characterStore.currentCharacter.nextLevelXP = parseInt(value);
  },
});
const characterRace = computed({
  get(): string {
    return characterStore.currentCharacter.race;
  },
  set(value: string): void {
    characterStore.currentCharacter.race = value;
  },
});
const gainedXPComputed = computed({
  get(): string {
    return gainedXP.value;
  },
  set(value: string): void {
    gainedXP.value = cleanNumberInput(parseInt(value)).toString();
  },
});
const XPProgress = computed(
  (): number =>
    (parseInt(characterCurrentXP.value) - XPToLevel[`Level${characterLevel.value}`]) /
    (parseInt(characterNextLevelXP.value) - XPToLevel[`Level${characterLevel.value}`]),
);
const XPRemainingToLevel = computed((): string =>
  (parseInt(characterNextLevelXP.value) - parseInt(characterCurrentXP.value)).toString(),
);

const addXP = (): void => {
  characterStore.currentCharacter.currentXP += parseInt(gainedXPComputed.value);
  gainedXP.value = '0';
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
  gainedXP.value = '0';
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
        :progress="XPProgress"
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
          :value="XPRemainingToLevel"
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
