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

  const valid = characterName.value && selectedAlignment.value;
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
          @click:clear="updateStoreAndCheckIsValid"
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

          <div id="alignments-area" class="d-flex flex-wrap justify-center align-center">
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

        <section id="description-textareas-area" class="my-4">
          <div class="d-flex flex-wrap justify-center align-center">
            <v-textarea
              id="ideals-textarea"
              v-model="ideals"
              class="description-textarea"
              :label="$t('character_creation.description.labels.ideals')"
              variant="outlined"
              color="primary"
              bgColor="white"
              hideDetails
              @update:model-value="updateStoreAndCheckIsValid"
            />
            <v-textarea
              id="bonds-textarea"
              v-model="bonds"
              class="description-textarea"
              :label="$t('character_creation.description.labels.bonds')"
              variant="outlined"
              color="primary"
              bgColor="white"
              hideDetails
              @update:model-value="updateStoreAndCheckIsValid"
            />
            <v-textarea
              id="flaws-textarea"
              v-model="flaws"
              class="description-textarea"
              :label="$t('character_creation.description.labels.flaws')"
              variant="outlined"
              color="primary"
              bgColor="white"
              hideDetails
              @update:model-value="updateStoreAndCheckIsValid"
            />
          </div>

          <v-textarea
            id="physical-appearance-textarea"
            v-model="physicalAppearance"
            class="description-textarea"
            :label="$t('character_creation.description.labels.physical_appearance')"
            variant="outlined"
            color="primary"
            bgColor="white"
            hideDetails
            @update:model-value="updateStoreAndCheckIsValid"
          />
          <v-textarea
            id="backstory-textarea"
            v-model="backstory"
            class="description-textarea mt-4"
            :label="$t('character_creation.description.labels.backstory')"
            variant="outlined"
            color="primary"
            bgColor="white"
            hideDetails
            @update:model-value="updateStoreAndCheckIsValid"
          />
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
    height: 70%;

    #description-alignment-area {
      #alignments-area {
        // 200px is the GeneralTitleIconDisplay.vue size
        // 8px is the margin, and there are 2 per side
        max-width: calc(200px * 3 + 8px * 6);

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

    #description-textareas-area {
      padding: 0 72px;

      .description-textarea {
        margin: 8px;
      }
    }
  }
}

@media (max-width: $tablet) {
  #description-scoll-area {
    height: 75% !important;
  }
}

@media (max-width: $phone) {
  #description-scoll-area {
    height: 55% !important;
  }
}
</style>
