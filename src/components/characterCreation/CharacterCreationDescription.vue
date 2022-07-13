<template>
  <div id="character-creation-description-area">
    <section id="character-creation-description" class="card">
      <h1 id="creation-description-header" class="card-header">
        {{ $t('character_creation.description.header') }}
      </h1>

      <div id="description-character-name-area">
        <label for="description-character-name">
          {{ $t('character_creation.description.labels.name') }}*
        </label>
        <input
          id="description-character-name"
          v-model="characterName"
          @input="updateStoreAndCheckIsValid"
        />
      </div>

      <div id="description-alignment-area">
        <h2 id="alignment-subheader" class="card-subheader">
          {{ $t('character_creation.description.subheaders.alignment') }}
        </h2>

        <div id="alignments-area">
          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulGood }"
            @click="selectedAlignment = ALIGNMENTS.lawfulGood"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.lawful_good') }}
            </p>
            <LawfulGoodIcon class="alignment-icon" />
          </button>
          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.neutralGood }"
            @click="selectedAlignment = ALIGNMENTS.neutralGood"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.neutral_good') }}
            </p>
            <NeutralGoodIcon class="alignment-icon" />
          </button>
          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticGood }"
            @click="selectedAlignment = ALIGNMENTS.chaoticGood"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.chaotic_good') }}
            </p>
            <ChaoticGoodIcon class="alignment-icon" />
          </button>

          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulNeutral }"
            @click="selectedAlignment = ALIGNMENTS.lawfulNeutral"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.lawful_neutral') }}
            </p>
            <LawfulNeutralIcon class="alignment-icon" />
          </button>
          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.neutral }"
            @click="selectedAlignment = ALIGNMENTS.neutral"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.neutral') }}
            </p>
            <NeutralIcon class="alignment-icon" />
          </button>
          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticNeutral }"
            @click="selectedAlignment = ALIGNMENTS.chaoticNeutral"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.chaotic_neutral') }}
            </p>
            <ChaoticNeutralIcon class="alignment-icon" />
          </button>

          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.lawfulEvil }"
            @click="selectedAlignment = ALIGNMENTS.lawfulEvil"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.lawful_evil') }}
            </p>
            <LawfulEvilIcon class="alignment-icon" />
          </button>
          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.neutralEvil }"
            @click="selectedAlignment = ALIGNMENTS.neutralEvil"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.neutral_evil') }}
            </p>
            <NeutralEvilIcon class="alignment-icon" />
          </button>
          <button
            class="description-alignment card"
            :class="{ 'selected-alignment': selectedAlignment === ALIGNMENTS.chaoticEvil }"
            @click="selectedAlignment = ALIGNMENTS.chaoticEvil"
          >
            <p class="alignment-header">
              {{ $t('character_creation.description.labels.chaotic_evil') }}
            </p>
            <ChaoticEvilIcon class="alignment-icon" />
          </button>
        </div>
      </div>
    </section>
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
      characterName: '',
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
        characterName: this.characterName,
        alignment: this.selectedAlignment,
      };

      this.setSelectedDescription(payload);

      this.$emit('descriptionIsValid', this.characterName && this.selectedAlignment);
    },
  },
};
</script>

<style lang="scss" scoped>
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

    $alignment-size: 250px;
    $alignment-margin: 16px;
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
          border: solid 4px var(--primary-text-color);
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
        border: solid 4px var(--primary-text-color) !important;
      }
    }
  }
}

@media (max-width: $phone) {
  #alignments-area {
    width: 250px !important;

    .description-alignment {
      margin: 8px 0 !important;
    }
  }
}
</style>
