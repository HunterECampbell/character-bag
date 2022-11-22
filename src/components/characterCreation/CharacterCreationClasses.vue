<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useCharacterCreationStore } from '@/stores/characterCreation';
import { mdiClose } from '@mdi/js';

import classesJSON from '@/dataJSON/classesJSON';

import ClassBonusSelections from '@/components/featuresAndTraits/ClassBonusSelections.vue';
import ClassFeatures from '@/components/featuresAndTraits/ClassFeatures.vue';
import ClassLevelFeatures from '@/components/featuresAndTraits/ClassLevelFeatures.vue';
import GeneralTitleIconDisplay from '../general/generalDisplays/GeneralTitleIconDisplay.vue';

import type { CharacterClass } from '@/global-types';

type AbbreviatedClass = { id: string; name: string; icon: string };

const emit = defineEmits(['update-class']);

const characterCreation = useCharacterCreationStore();

const bonusesAreValid = ref(false);
const displayedClassData = ref<CharacterClass>();
const classes = ref<AbbreviatedClass[]>([]);
const showClassData = ref(false);
const spellModalIsOpen = ref(false);

onMounted((): void => {
  classes.value = classesJSON.map((characterClass) => {
    return {
      id: characterClass.id,
      name: characterClass.name,
      icon: characterClass.icon,
    };
  });
});

const closeModal = (): void => {
  if (!spellModalIsOpen.value) showClassData.value = false;
};
const deselectClass = (): void => {
  characterCreation.setSelectedClass(undefined);
  emit('update-class', false);
};
const openModalWithClassData = (index: number): void => {
  displayedClassData.value = classesJSON[index];
  showClassData.value = true;
};
const selectClass = (): void => {
  characterCreation.setSelectedClass(displayedClassData.value);
  closeModal();
  emit('update-class', true);
};
const setBonusesAreValid = (value: boolean): void => {
  bonusesAreValid.value = value;
};
</script>

<template>
  <div id="character-creation-classes-area">
    <v-card id="character-creation-classes" class="pa-4" color="global-white">
      <section
        id="creation-classes-header-area"
        class="d-flex flex-column justify-center align-center"
      >
        <h1 id="creation-classes-header" class="text-center pb-4">
          {{ $t('character_creation.classes.title') }}
        </h1>

        <v-btn
          v-if="characterCreation.selectedClassGetter?.id"
          id="deselect-character-button-top"
          class="mb-4"
          :title="$t('character_creation.classes.modal.buttons.titles.deselect_class')"
          color="error"
          @click="deselectClass"
        >
          {{ $t('character_creation.classes.modal.buttons.deselect_class') }}
        </v-btn>
      </section>

      <section
        id="creation-classes-cards-area"
        class="px-4 overflow-auto d-flex flex-wrap justify-center align-center"
      >
        <GeneralTitleIconDisplay
          v-for="(characterClass, index) in classes"
          :id="`${characterClass.id}-button`"
          :key="characterClass.id"
          class="class-card pa-0 ma-2 elevation-4 rounded-lg d-flex justify-center align-center"
          :class="{
            'selected-class': characterCreation.selectedClassGetter?.id === characterClass.id,
          }"
          :title="characterClass.name ? characterClass.name : $t('classes.custom')"
          :customIcon="characterClass.icon ? `Class${characterClass.icon}` : undefined"
          :mdiIcon="!characterClass.icon ? 'mdiHelp' : undefined"
          :disabled="
            !!characterCreation.selectedClassGetter?.id &&
            characterCreation.selectedClassGetter?.id !== characterClass.id
          "
          isButton
          @click="openModalWithClassData(index)"
        />
      </section>
    </v-card>

    <v-overlay
      id="class-data-modal"
      v-model="showClassData"
      class="d-flex justify-center align-center"
      :class="{ 'spell-modal-open': spellModalIsOpen }"
      width="100%"
      height="100%"
    >
      <v-card
        id="class-data-card"
        v-click-outside="closeModal"
        class="pa-4 rounded-lg"
        color="global-white"
        location="center"
      >
        <div id="class-data-header-area" class="pb-4">
          <h1 id="class-data-header" class="text-center">
            {{ displayedClassData?.name || $t('classes.custom') }}
          </h1>

          <v-btn
            class="close-modal-button"
            :title="$t('character_creation.classes.modal.buttons.titles.close')"
            color="primary"
            :icon="mdiClose"
            @click="closeModal"
          />
        </div>

        <div id="class-data-body-area" class="overflow-auto">
          <ClassFeatures v-if="displayedClassData !== undefined" :classData="displayedClassData" />

          <v-divider v-if="displayedClassData?.bonuses" class="ma-4 rounded-lg" thickness="4px" />

          <ClassBonusSelections
            v-if="displayedClassData?.bonuses"
            :classData="displayedClassData"
            @all-bonuses-selected="setBonusesAreValid"
            @spell-modal-open="spellModalIsOpen = $event"
          />

          <v-divider class="ma-4 rounded-lg" thickness="4px" />

          <ClassLevelFeatures
            v-if="displayedClassData !== undefined"
            :classData="displayedClassData"
          />
        </div>

        <div id="class-data-footer-area" class="pt-6 d-flex justify-end">
          <v-btn
            v-if="characterCreation.selectedClassGetter?.id !== displayedClassData?.id"
            id="select-character-button"
            :title="$t('character_creation.classes.modal.buttons.titles.select_class')"
            :disabled="displayedClassData?.bonuses && !bonusesAreValid"
            color="primary"
            @click="selectClass"
          >
            {{ $t('character_creation.classes.modal.buttons.select_class') }}
          </v-btn>

          <v-btn
            v-else
            id="deselect-character-button"
            :title="$t('character_creation.classes.modal.buttons.titles.deselect_class')"
            color="error"
            @click="deselectClass"
          >
            {{ $t('character_creation.classes.modal.buttons.deselect_class') }}
          </v-btn>
        </div>
      </v-card>
    </v-overlay>
  </div>
</template>

<style lang="scss" scoped>
#character-creation-classes-area {
  height: 100%;

  #character-creation-classes {
    height: inherit;

    #creation-classes-header {
      font-size: 2em;
    }

    .class-card {
      border: solid 4px transparent;

      &:disabled {
        background: $disabled;
        border: solid 4px transparent !important;
      }
    }
    .selected-class {
      border: solid 4px var(--secondary-text-color);
    }

    #creation-classes-cards-area {
      max-height: 52vh;
    }
  }
}

#class-data-card {
  width: 70%;
  height: 80%;
  max-height: 80%;

  .close-modal-button {
    position: absolute;
    top: 15px;
    right: 16px;
  }
}

#class-data-body-area {
  height: 85%;
}

@media (max-width: $phone) {
  #creation-classes-cards-area {
    max-height: 48vh !important;
  }

  #class-data-card {
    width: 95%;
  }

  #class-data-body-area {
    height: 80%;
  }
}
</style>
