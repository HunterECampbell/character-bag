<template>
  <div id="character-creation-description-area">
    <div id="character-creation-description" class="card">
      <h1 id="creation-description-header" class="card-header">
        {{ $t('character_creation.description.header') }}
      </h1>

      <section id="description-character-name-area">
        <label for="description-character-name">
          {{ $t('character_creation.description.labels.name') }}*
        </label>
        <input
          id="description-character-name"
          v-model="characterName"
          @input="updateStoreAndCheckIsValid"
        />
      </section>

      <section id="description-alignment-area">
        <h2 id="alignment-subheader" class="card-subheader">
          {{ $t('character_creation.description.subheaders.alignment') }}*
        </h2>

        <div id="alignments-area">
          <button
            id="lawful-good-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulGood,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.lawfulGood,
            }"
            @click="selectedAlignment = ALIGNMENTS.lawfulGood"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.lawful_good') }}
            </p>
            <LawfulGoodIcon class="alignment-icon" />
          </button>
          <button
            id="neutral-good-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.neutralGood,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.neutralGood,
            }"
            @click="selectedAlignment = ALIGNMENTS.neutralGood"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.neutral_good') }}
            </p>
            <NeutralGoodIcon class="alignment-icon" />
          </button>
          <button
            id="chaotic-good-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticGood,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.chaoticGood,
            }"
            @click="selectedAlignment = ALIGNMENTS.chaoticGood"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.chaotic_good') }}
            </p>
            <ChaoticGoodIcon class="alignment-icon" />
          </button>

          <button
            id="lawful-neutral-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulNeutral,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.lawfulNeutral,
            }"
            @click="selectedAlignment = ALIGNMENTS.lawfulNeutral"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.lawful_neutral') }}
            </p>
            <LawfulNeutralIcon class="alignment-icon" />
          </button>
          <button
            id="neutral-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.neutral,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.neutral,
            }"
            @click="selectedAlignment = ALIGNMENTS.neutral"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.neutral') }}
            </p>
            <NeutralIcon class="alignment-icon" />
          </button>
          <button
            id="chaotic-neutral-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticNeutral,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.chaoticNeutral,
            }"
            @click="selectedAlignment = ALIGNMENTS.chaoticNeutral"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.chaotic_neutral') }}
            </p>
            <ChaoticNeutralIcon class="alignment-icon" />
          </button>

          <button
            id="lawful-evil-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulEvil,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.lawfulEvil,
            }"
            @click="selectedAlignment = ALIGNMENTS.lawfulEvil"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.lawful_evil') }}
            </p>
            <LawfulEvilIcon class="alignment-icon" />
          </button>
          <button
            id="neutral-evil-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.neutralEvil,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.neutralEvil,
            }"
            @click="selectedAlignment = ALIGNMENTS.neutralEvil"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.neutral_evil') }}
            </p>
            <NeutralEvilIcon class="alignment-icon" />
          </button>
          <button
            id="chaotic-evil-alignment"
            class="description-alignment card"
            :class="{
              'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticEvil,
              'not-selected-alignment':
                selectedAlignment && selectedAlignment !== ALIGNMENTS.chaoticEvil,
            }"
            @click="selectedAlignment = ALIGNMENTS.chaoticEvil"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.chaotic_evil') }}
            </p>
            <ChaoticEvilIcon class="alignment-icon" />
          </button>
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
  </div>
</template>

<script>
import { mapMutations } from 'vuex';

export default {
  name: 'CharacterCreationDescription',
  data() {
    return {
      ALIGNMENTS: {
        lawfulGood: 'lawful_good',
        neutralGood: 'neutral_good',
        chaoticGood: 'chaotic_good',
        lawfulNeutral: 'lawful_neutral',
        neutral: 'neutral',
        chaoticNeutral: 'chaotic_neutral',
        lawfulEvil: 'lawful_evil',
        neutralEvil: 'neutral_evil',
        chaoticEvil: 'chaotic_evil',
      },
      backstory: '',
      bonds: '',
      characterName: '',
      flaws: '',
      ideals: '',
      physicalAppearance: '',
      selectedAlignment: '',
    };
  },
  watch: {
    selectedAlignment() {
      this.updateStoreAndCheckIsValid();
    },
  },
  methods: {
    ...mapMutations('characterCreation', ['setSelectedDescription']),
    updateStoreAndCheckIsValid() {
      const payload = {
        alignment: this.selectedAlignment,
        backstory: this.backstory,
        bonds: this.bonds,
        characterName: this.characterName,
        flaws: this.flaws,
        ideals: this.ideals,
        physicalAppearance: this.physicalAppearance,
      };
      this.setSelectedDescription(payload);

      const valid = this.characterName !== '' && this.selectedAlignment !== '';
      this.$emit('descriptionIsValid', valid);
    },
  },
};
</script>

<style lang="scss" scoped>
$alignment-size: 250px;
$alignment-margin: 16px;

#character-creation-description-area {
  height: 94%;
  margin-top: -42px;

  #character-creation-description {
    overflow: auto;
    height: 100%;

    #description-character-name-area {
      display: flex;
      flex-direction: column;
      justify-content: center;

      #description-character-name {
        width: inherit;
      }
    }

    #alignment-subheader {
      margin-bottom: 0;
    }

    #alignments-area {
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      width: calc($alignment-size * 3 + $alignment-margin * 6);

      .description-alignment {
        display: flex;
        align-items: center;
        width: $alignment-size;
        height: $alignment-size;
        margin: $alignment-margin;
        border-radius: 8px;
        background: var(--primary-color);
        border: solid 4px transparent;

        &:hover {
          border: solid 4px var(--secondary-text-color);
        }

        &:disabled {
          background: $disabled;
          cursor: default !important;
          border: solid 4px transparent !important;
          box-shadow: none !important;

          .alignment-header {
            color: var(--secondary-text-color);
          }

          .alignment-icon {
            fill: var(--secondary-text-color);
          }
        }

        .alignment-header {
          margin-top: 0;
          margin-bottom: 16px;
          font-size: 32px;
        }

        .alignment-icon {
          margin: 0 auto;
          padding: 8px;
          fill: var(--primary-text-color);
        }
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

    #description-textareas-area {
      margin-top: 32px;

      .textarea-area {
        display: flex;
        flex-direction: column;
        flex-grow: 1;

        textarea {
          width: inherit;
        }
      }

      #three-textareas {
        display: flex;
      }

      #bonds-area {
        padding: 0 32px;
      }
    }
  }
}

@media (max-width: $phone) {
  #alignments-area {
    width: $alignment-size !important;

    .description-alignment {
      margin: $alignment-margin/2 0 !important;
    }
  }

  #three-textareas {
    flex-direction: column;
  }

  #bonds-area {
    padding: 0 !important;
  }
}
</style>
