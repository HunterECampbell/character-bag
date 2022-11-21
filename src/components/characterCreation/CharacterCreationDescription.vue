<script lang="ts" setup>
import { ref, watch } from 'vue';
import { useCharacterCreationStore } from '@/stores/characterCreation';
import { mdiAccountCheck, mdiAccountQuestion } from '@mdi/js';

import GeneralTitleIconDisplay from '@/components/general/generalDisplays/GeneralTitleIconDisplay.vue';

const characterCreationStore = useCharacterCreationStore();

const emit = defineEmits(['description-is-valid']);

const ALIGNMENTS = {
  lawfulGood: 'lawful_good',
  neutralGood: 'neutral_good',
  chaoticGood: 'chaotic_good',
  lawfulNeutral: 'lawful_neutral',
  neutral: 'neutral',
  chaoticNeutral: 'chaotic_neutral',
  lawfulEvil: 'lawful_evil',
  neutralEvil: 'neutral_evil',
  chaoticEvil: 'chaotic_evil',
};
const backstory = ref('');
const bonds = ref('');
const characterName = ref('');
const flaws = ref('');
const ideals = ref('');
const physicalAppearance = ref('');
const selectedAlignment = ref('');

watch(selectedAlignment, () => {
  updateStoreAndCheckIsValid();
});

const updateStoreAndCheckIsValid = (): void => {
  const payload = {
    alignment: selectedAlignment.value,
    backstory: backstory.value,
    bonds: bonds.value,
    characterName: characterName.value,
    flaws: flaws.value,
    ideals: ideals.value,
    physicalAppearance: physicalAppearance.value,
  };
  characterCreationStore.setSelectedDescription(payload);

  const valid = characterName.value !== '' && selectedAlignment.value !== '';
  emit('description-is-valid', valid);
};
</script>

<template>
  <div id="character-creation-description-area">
    <v-card id="character-creation-description" class="pa-4" color="global-white">
      <section
        id="creation-description-header-area"
        class="d-flex flex-column justify-center align-center"
      >
        <h1 id="creation-description-header" class="text-center pb-4">
          {{ $t('character_creation.description.header') }}
        </h1>
      </section>

      <section id="description-character-name-area">
        <v-text-field
          id="description-character-name"
          v-model="characterName"
          :label="`${$t('character_creation.description.labels.name')}*`"
          :prependInnerIcon="characterName ? mdiAccountCheck : mdiAccountQuestion"
          variant="outlined"
          color="primary"
          bgColor="white"
          autofocus
          clearable
          hideDetails
          persistentClear
          @update:model-value="updateStoreAndCheckIsValid"
        />
      </section>

      <section
        id="description-alignment-area"
        class="mt-4 d-flex flex-column justify-center align-center"
      >
        <h2 id="alignment-subheader" class="card-subheader">
          {{ $t('character_creation.description.subheaders.alignment') }}*
        </h2>

        <div id="alignments-area" class="d-flex flex-wrap">
          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulGood,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.lawfulGood,
            }"
            :title="$t('character_creation.description.labels.lawful_good')"
            customIcon="AlignmentLawfulGoodIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.lawfulGood
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.lawfulGood)
            "
          />
          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.neutralGood,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.neutralGood,
            }"
            :title="$t('character_creation.description.labels.neutral_good')"
            customIcon="AlignmentNeutralGoodIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.neutralGood
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.neutralGood)
            "
          />
          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticGood,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.chaoticGood,
            }"
            :title="$t('character_creation.description.labels.chaotic_good')"
            customIcon="AlignmentChaoticGoodIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.chaoticGood
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.chaoticGood)
            "
          />

          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulNeutral,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.lawfulNeutral,
            }"
            :title="$t('character_creation.description.labels.lawful_neutral')"
            customIcon="AlignmentLawfulNeutralIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.lawfulNeutral
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.lawfulNeutral)
            "
          />
          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.neutral,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.neutral,
            }"
            :title="$t('character_creation.description.labels.neutral')"
            customIcon="AlignmentNeutralIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.neutral
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.neutral)
            "
          />
          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticNeutral,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.chaoticNeutral,
            }"
            :title="$t('character_creation.description.labels.chaotic_neutral')"
            customIcon="AlignmentChaoticNeutralIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.chaoticNeutral
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.chaoticNeutral)
            "
          />

          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulEvil,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.lawfulEvil,
            }"
            :title="$t('character_creation.description.labels.lawful_evil')"
            customIcon="AlignmentLawfulEvilIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.lawfulEvil
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.lawfulEvil)
            "
          />
          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.neutralEvil,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.neutralEvil,
            }"
            :title="$t('character_creation.description.labels.neutral_evil')"
            customIcon="AlignmentNeutralEvilIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.neutralEvil
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.neutralEvil)
            "
          />
          <GeneralTitleIconDisplay
            class="alignment-icon"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticEvil,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.chaoticEvil,
            }"
            :title="$t('character_creation.description.labels.chaotic_evil')"
            customIcon="AlignmentChaoticEvilIcon"
            isButton
            isMdiButton
            @click="
              selectedAlignment === ALIGNMENTS.chaoticEvil
                ? (selectedAlignment = '')
                : (selectedAlignment = ALIGNMENTS.chaoticEvil)
            "
          />
        </div>
      </section>

      <section id="description-textareas-area">
        <section id="three-textareas">
          <div class="textarea-area">
            <label for="ideals-textarea">
              {{ $t('character_creation.description.labels.ideals') }}
            </label>
            <textarea id="ideals-textarea" v-model="ideals" @input="updateStoreAndCheckIsValid" />
          </div>
          <div id="bonds-area" class="textarea-area">
            <label for="bonds-textarea">
              {{ $t('character_creation.description.labels.bonds') }}
            </label>
            <textarea id="bonds-textarea" v-model="bonds" @input="updateStoreAndCheckIsValid" />
          </div>
          <div class="textarea-area">
            <label for="flaws-textarea">
              {{ $t('character_creation.description.labels.flaws') }}
            </label>
            <textarea id="flaws-textarea" v-model="flaws" @input="updateStoreAndCheckIsValid" />
          </div>
        </section>

        <div class="textarea-area">
          <label for="physical-appearance-textarea">
            {{ $t('character_creation.description.labels.physical_appearance') }}
          </label>
          <textarea
            id="physical-appearance-textarea"
            v-model="physicalAppearance"
            @input="updateStoreAndCheckIsValid"
          />
        </div>

        <div class="textarea-area">
          <label for="backstory-textarea">
            {{ $t('character_creation.description.labels.backstory') }}
          </label>
          <textarea
            id="backstory-textarea"
            v-model="backstory"
            @input="updateStoreAndCheckIsValid"
          />
        </div>
      </section>
    </v-card>
  </div>
</template>

<style lang="scss" scoped>
#character-creation-description-area {
  height: 100%;

  #character-creation-description {
    height: inherit;

    #creation-description-header {
      font-size: 2em;
    }
  }

  #description-character-name-area {
    ::v-deep(.v-field__input) {
      font-size: 20px;
    }
    ::v-deep(.v-field__prepend-inner) {
      padding-right: 8px;
    }
    ::v-deep(.v-field .v-icon) {
      font-size: 26px;
      margin-top: 2px;
    }
    ::v-deep(.v-label) {
      font-size: 20px;
    }
  }

  #description-alignment-area {
    #alignments-area {
      // 200px is the GeneralTitleIconDisplay.vue size
      // 8px is the margin, and there are 2 per side
      width: calc(200px * 3 + 8px * 6);

      .alignment-icon {
        margin: 8px;
      }

      .selected-alignment {
        border: solid 4px var(--secondary-text-color) !important;
      }
      .not-selected-alignment {
        background: $disabled !important;

        .alignment-header {
          color: var(--secondary-text-color);
        }

        .alignment-icon {
          fill: var(--secondary-text-color);
        }
      }
    }
  }
}

// $alignment-size: 250px;
// $alignment-margin: 16px;

// #character-creation-description-area {
//   height: 94%;
//   margin-top: -42px;

//   #character-creation-description {
//     overflow: auto;
//     height: 100%;

//     #description-character-name-area {
//       display: flex;
//       flex-direction: column;
//       justify-content: center;

//       #description-character-name {
//         width: inherit;
//       }
//     }

//     #alignment-subheader {
//       margin-bottom: 0;
//     }

//     #alignments-area {
//       margin: 0 auto;
//       display: flex;
//       flex-wrap: wrap;
//       width: calc($alignment-size * 3 + $alignment-margin * 6);

//       .description-alignment {
//         display: flex;
//         align-items: center;
//         width: $alignment-size;
//         height: $alignment-size;
//         margin: $alignment-margin;
//         border-radius: 8px;
//         background: var(--primary-color);
//         border: solid 4px transparent;

//         &:hover {
//           border: solid 4px var(--secondary-text-color);
//         }

//         &:disabled {
//           background: $disabled;
//           cursor: default !important;
//           border: solid 4px transparent !important;
//           box-shadow: none !important;

//           .alignment-header {
//             color: var(--secondary-text-color);
//           }

//           .alignment-icon {
//             fill: var(--secondary-text-color);
//           }
//         }

//         .alignment-header {
//           margin-top: 0;
//           margin-bottom: 16px;
//           font-size: 28px;
//         }

//         .alignment-icon {
//           padding: 8px;
//           fill: var(--primary-text-color);
//           height: 70%;
//         }
//       }
//       .selected-alignment {
//         border: solid 4px var(--secondary-text-color) !important;
//       }
//       .not-selected-alignment {
//         background: $disabled !important;

//         .alignment-header {
//           color: var(--secondary-text-color);
//         }

//         .alignment-icon {
//           fill: var(--secondary-text-color);
//         }
//       }
//     }

//     #description-textareas-area {
//       margin-top: 32px;

//       .textarea-area {
//         display: flex;
//         flex-direction: column;
//         flex-grow: 1;

//         textarea {
//           width: inherit;
//         }
//       }

//       #three-textareas {
//         display: flex;
//       }

//       #bonds-area {
//         padding: 0 32px;
//       }
//     }
//   }
// }

// @media (max-width: $phone) {
//   #alignments-area {
//     width: $alignment-size !important;

//     .description-alignment {
//       margin: $alignment-margin/2 0 !important;
//     }
//   }

//   #three-textareas {
//     flex-direction: column;
//   }

//   #bonds-area {
//     padding: 0 !important;
//   }
// }
</style>
