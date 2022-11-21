<script lang="ts" setup>
import { ref, watch } from 'vue';
import { useCharacterCreationStore } from '@/stores/characterCreation';
import { mdiAccountCheck, mdiAccountQuestion } from '@mdi/js';

import GeneralTitleIconDisplay from '@/components/general/generalDisplays/GeneralTitleIconDisplay.vue';

const characterCreationStore = useCharacterCreationStore();

const emit = defineEmits(['description-is-valid']);

type AlignmentIcon =
  | 'AlignmentLawfulGoodIcon'
  | 'AlignmentNeutralGoodIcon'
  | 'AlignmentChaoticGoodIcon'
  | 'AlignmentLawfulNeutralIcon'
  | 'AlignmentNeutralIcon'
  | 'AlignmentChaoticNeutralIcon'
  | 'AlignmentLawfulEvilIcon'
  | 'AlignmentNeutralEvilIcon'
  | 'AlignmentChaoticEvilIcon';
type AlignmentName =
  | 'lawful_good'
  | 'neutral_good'
  | 'chaotic_good'
  | 'lawful_neutral'
  | 'neutral'
  | 'chaotic_neutral'
  | 'lawful_evil'
  | 'neutral_evil'
  | 'chaotic_evil';

const alignments: { [key: string]: { name: AlignmentName; icon: AlignmentIcon } } = {
  lawfulGood: {
    name: 'lawful_good',
    icon: 'AlignmentLawfulGoodIcon',
  },
  neutralGood: {
    name: 'neutral_good',
    icon: 'AlignmentNeutralGoodIcon',
  },
  chaoticGood: {
    name: 'chaotic_good',
    icon: 'AlignmentChaoticGoodIcon',
  },
  lawfulNeutral: {
    name: 'lawful_neutral',
    icon: 'AlignmentLawfulNeutralIcon',
  },
  neutral: {
    name: 'neutral',
    icon: 'AlignmentNeutralIcon',
  },
  chaoticNeutral: {
    name: 'chaotic_neutral',
    icon: 'AlignmentChaoticNeutralIcon',
  },
  lawfulEvil: {
    name: 'lawful_evil',
    icon: 'AlignmentLawfulEvilIcon',
  },
  neutralEvil: {
    name: 'neutral_evil',
    icon: 'AlignmentNeutralEvilIcon',
  },
  chaoticEvil: {
    name: 'chaotic_evil',
    icon: 'AlignmentChaoticEvilIcon',
  },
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

const selectAlignment = (alignment: AlignmentName): void => {
  selectedAlignment.value === alignment
    ? (selectedAlignment.value = '')
    : (selectedAlignment.value = alignment);
};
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
          :class="{ 'empty-character-name': !characterName }"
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

      <div id="description-scoll-area" class="overflow-auto my-4">
        <section
          id="description-alignment-area"
          class="mt-4 d-flex flex-column justify-center align-center"
        >
          <h2 id="alignment-subheader" class="card-subheader">
            {{ $t('character_creation.description.subheaders.alignment') }}*
          </h2>

          <div id="alignments-area" class="d-flex flex-wrap">
            <GeneralTitleIconDisplay
              v-for="alignment in alignments"
              :key="alignment.name"
              class="alignment-icon"
              :class="{
                'selected-alignment': selectedAlignment === alignment.name,
                'not-selected-alignment': selectedAlignment && selectedAlignment !== alignment.name,
              }"
              :title="$t(`character_creation.description.labels.${alignment.name}`)"
              :customIcon="alignment.icon"
              isButton
              @click="selectAlignment(alignment.name)"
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
      </div>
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
    ::v-deep(.v-field--active .v-label) {
      font-size: 12px;
    }
    ::v-deep(.v-label) {
      font-size: 20px;
    }
  }

  #description-scoll-area {
    max-height: 500px; // TODO: Fix this for all screens

    #description-alignment-area {
      #alignments-area {
        // 200px is the GeneralTitleIconDisplay.vue size
        // 8px is the margin, and there are 2 per side
        width: calc(200px * 3 + 8px * 6);

        .alignment-icon {
          margin: 8px;
          border: solid 4px transparent;
        }

        .selected-alignment {
          border: solid 4px var(--secondary-text-color) !important;
        }
        .not-selected-alignment {
          background: $disabled !important;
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
