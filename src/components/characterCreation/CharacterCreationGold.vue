<template>
  <div id="character-creation-starting-gold-area">
    <div id="character-creation-starting-gold" class="card">
      <div v-if="!selectedClass.id" id="empty-area">
        <p class="card-header">
          {{ $t('character_creation.starting_gold.empty_header_1') }}
        </p>
        <p class="card-header">
          {{ $t('character_creation.starting_gold.empty_header_2') }}
        </p>
      </div>

      <div v-else id="gold-area">
        <h1 id="creation-starting-gold-header" class="card-header">
          {{ $t('character_creation.starting_gold.header') }}
        </h1>

        <div id="subheader-area">
          <p class="card-subheader">
            {{ $t('character_creation.starting_gold.subheaders.roll') }}
            {{ startingGoldRoll[selectedClass.id] }}
            <span v-if="selectedClass.id !== 'monk'">
              {{ $t('character_creation.starting_gold.subheaders.times_by_10') }}
            </span>
          </p>
        </div>

        <div id="auto-generate-button-area">
          <button
            id="auto-generate-gold-button"
            class="primary-button"
            :title="$t('character_creation.starting_gold.buttons.titles.generate_gold')"
            @click="generateGold"
          >
            {{ $t('character_creation.starting_gold.buttons.generate_gold') }}
          </button>
        </div>

        <div id="gold-value-area" class="card">
          <p id="gold-value-header">
            {{ $t('currencies.gold_pieces') }}
          </p>
          <p id="gold-value-subheader">
            {{ `(${$t('currencies.abbreviated.gold')})` }}
          </p>

          <div id="input-area">
            <label for="gold-value-input" />
            <input
              id="gold-value-input"
              v-model="startingGold"
              type="number"
              @input="
                roundGold();
                updateStoreAndCheckIsValid();
              "
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex';

export default {
  name: 'CharacterCreationGold',
  data() {
    return {
      rolls: {
        barbarian: { min: 2, max: 8 },
        bard: { min: 5, max: 20 },
        cleric: { min: 5, max: 20 },
        druid: { min: 2, max: 8 },
        fighter: { min: 5, max: 20 },
        monk: { min: 5, max: 20 },
        paladin: { min: 5, max: 20 },
        ranger: { min: 5, max: 20 },
        rogue: { min: 4, max: 16 },
        sorcerer: { min: 3, max: 12 },
        warlock: { min: 4, max: 16 },
        wizard: { min: 4, max: 16 },
      },
      startingGold: '0',
      startingGoldRoll: {
        barbarian: '2d4',
        bard: '5d4',
        cleric: '5d4',
        druid: '2d4',
        fighter: '5d4',
        monk: '5d4',
        paladin: '5d4',
        ranger: '5d4',
        rogue: '4d4',
        sorcerer: '3d4',
        warlock: '4d4',
        wizard: '4d4',
      },
    };
  },
  computed: {
    ...mapGetters('characterCreation', ['selectedClass']),
  },
  watch: {
    'selectedClass.id'() {
      this.startingGold = '0';
      this.$emit('goldIsValid', false);
    },
  },
  methods: {
    ...mapMutations('characterCreation', ['setStartingGold']),
    generateGold() {
      const className = this.selectedClass.id;
      let gold = Math.floor(
        Math.random() * (this.rolls[className].max - this.rolls[className].min + 1) +
          this.rolls[className].min,
      );

      if (className !== 'monk') gold *= 10;

      this.startingGold = gold;
      this.updateStoreAndCheckIsValid();
    },
    roundGold() {
      this.startingGold = Math.round(parseInt(this.startingGold));
    },
    updateStoreAndCheckIsValid() {
      this.setStartingGold(parseInt(this.startingGold));

      const valid = this.startingGold !== '';
      this.$emit('goldIsValid', valid);
    },
  },
};
</script>

<style lang="scss" scoped>
#character-creation-starting-gold-area {
  height: 94%;
  margin-top: -42px;

  #empty-area {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;

    .card-header {
      font-weight: bold;
      margin: 0;
      color: $global-dark;
    }
  }

  #character-creation-starting-gold {
    overflow: auto;
    height: 100%;

    #subheader-area {
      margin-top: -16px;

      .card-subheader {
        margin: 0;
        color: $global-dark;
      }
    }

    #auto-generate-button-area {
      display: flex;
      justify-content: center;
      margin: 32px 0 24px 0;
    }

    #gold-value-area {
      height: 200px;
      width: 200px;
      min-height: 200px;
      min-width: 200px;
      max-height: 200px;
      max-width: 200px;
      border-radius: 8px;
      margin: 0 auto;
      margin-top: 32px;
      background: var(--primary-color);
      text-align: center;
      display: flex;
      justify-content: center;

      #gold-value-header {
        font-size: 32px;
        margin: 0;
      }

      #gold-value-subheader {
        font-size: 24px;
        margin: 0;
      }

      #input-area {
        display: flex;
        align-items: center;
        flex-grow: 1;

        #gold-value-input {
          width: inherit;
          font-size: 48px;
          height: 72px;
          margin: 0;
          text-align: center;

          &::-webkit-outer-spin-button,
          &::-webkit-inner-spin-button {
            -webkit-appearance: none;
          }
          &[type='number'] {
            -moz-appearance: textfield;
          }
        }
      }
    }
  }
}
</style>
