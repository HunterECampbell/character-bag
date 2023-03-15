<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useNameAndXPStore } from '@/stores/character/nameAndXP/nameAndXP.store';
import type { Level } from '@/types';

import CharacterSheetExperienceIcon from '@/assets/svg-components/character-sheet-experience-icon.vue';
import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';
import MyInput from '../my-components/MyInput.vue';
import MyModal from '../my-components/MyModal.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';

const characterStore = useCharacterStore();
const nameAndXPStore = useNameAndXPStore();

const showXPModal = ref(false);
const XPUpdated = ref(0);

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
    nameAndXPStore.setCurrentXP(parseInt(value));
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
    nameAndXPStore.setGainedXP(isNaN(parseInt(value)) ? 0 : parseInt(value));
  },
});

const addXP = (): void => {
  nameAndXPStore.addXP();
  calculateLevel();
  toggleAddXPModal();
  saveCharacter();
};
const calculateLevel = (): void => {
  nameAndXPStore.calculateLevel();
};
const cancelGainedXP = (): void => {
  gainedXPComputed.value = '0';
  toggleAddXPModal();
};
const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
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
      @blur="saveCharacter"
    />

    <div id="race-and-class-area" class="mt-4 flex">
      <my-input
        id="character-race-input"
        v-model="characterRace"
        class="pr-2"
        type="text"
        :name="$t('character_sheet.name_and_xp.race')"
        @blur="saveCharacter"
      />
      <my-input
        id="character-class-input"
        v-model="characterClass"
        class="pl-2"
        type="text"
        :name="$t('character_sheet.name_and_xp.class')"
        @blur="saveCharacter"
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
          :key="XPUpdated"
          v-model="characterCurrentXP"
          :class="{ 'pr-2': characterLevel < 20 }"
          type="number"
          min="0"
          :name="$t('character_sheet.name_and_xp.current_xp')"
          @blur="
            XPUpdated++;
            saveCharacter();
          "
        />
        <my-input
          v-if="characterLevel < 20"
          id="xp-to-level-input"
          :value="nameAndXPStore.XPRemainingToNextLevel.toString()"
          class="pl-2"
          type="number"
          :name="$t('character_sheet.name_and_xp.xp_to_level')"
          disabled
          @blur="saveCharacter"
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
      <CharacterSheetExperienceIcon class="mx-auto mb-2" />
      <h1 id="add-xp-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.name_and_xp.add_xp_modal.title') }}
      </h1>
      <my-input
        id="add-xp-input"
        :key="XPUpdated"
        v-model="gainedXPComputed"
        class="mt-8"
        type="number"
        :name="$t('character_sheet.name_and_xp.add_xp_modal.experience_gained')"
        min="0"
        large
        @blur="XPUpdated++"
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
}

@media (max-height: $tablet) {
  #race-and-class-area,
  #current-and-remaining-xp-area {
    flex-wrap: wrap;

    #character-race-input,
    #current-xp-input {
      padding-right: 0 !important;
    }

    #character-class-input,
    #xp-to-level-input {
      padding-left: 0 !important;
      padding-top: 8px;
    }
  }
}
</style>
