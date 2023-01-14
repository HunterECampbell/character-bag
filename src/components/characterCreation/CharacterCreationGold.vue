<script lang="ts" setup>
import { ref, watch } from 'vue';
import { useCharacterCreationStore } from '@/stores/characterCreation';

import CoinDisplay from '@/components/general/CoinDisplay.vue';

const emit = defineEmits(['gold-is-valid']);

const characterCreationStore = useCharacterCreationStore();

watch(
  () => characterCreationStore.selectedClassGetter,
  () => {
    if (coinAmount.value) {
      coinAmount.value = 0;
      emit('gold-is-valid', false);
    }
  },
  { deep: true },
);

const coinAmount = ref(0);
const coinComponent = ref(null);
const rolls = {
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
};
const startingGoldRoll = {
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
};

const generateGold = (): void => {
  const className = characterCreationStore.selectedClassGetter?.id as keyof typeof rolls;

  if (className) {
    let gold = Math.floor(
      Math.random() * (rolls[className].max - rolls[className].min + 1) + rolls[className].min,
    );

    if (className !== 'monk') gold *= 10;

    coinAmount.value = gold;
    // @ts-expect-error This is accessing the "coinAmount" value, which is always a number
    // Marking as null per the docs: https://vuejs.org/guide/essentials/template-refs.html#ref-on-component
    coinComponent.value.coinAmount = gold;
    updateStoreAndCheckIsValid();
  }
};
const updateCoinValue = (e: number): void => {
  coinAmount.value = e;
  updateStoreAndCheckIsValid();
};
const updateStoreAndCheckIsValid = (): void => {
  characterCreationStore.setStartingGold(coinAmount.value);

  const valid = !!coinAmount.value;
  emit('gold-is-valid', valid);
};
</script>

<template>
  <div id="character-creation-starting-gold-area">
    <v-card id="character-creation-starting-gold" class="pa-4" color="global-white">
      <div
        v-if="!characterCreationStore.selectedClassGetter?.id"
        id="empty-area"
        class="d-flex flex-column justify-center align-center"
      >
        <h1 class="card-header">
          {{ $t('character_creation.starting_gold.empty_header_1') }}
        </h1>
        <h1 class="card-header">
          {{ $t('character_creation.starting_gold.empty_header_2') }}
        </h1>
      </div>

      <div v-else id="gold-area" class="d-flex flex-column justify-center align-center">
        <h1 id="creation-starting-gold-header" class="card-header">
          {{ $t('character_creation.starting_gold.header') }}
        </h1>

        <div id="subheader-area">
          <h2 class="card-subheader">
            {{ $t('character_creation.starting_gold.subheaders.roll') }}
            {{
              startingGoldRoll[
                characterCreationStore.selectedClassGetter.id as keyof typeof startingGoldRoll
              ]
            }}
            <span v-if="characterCreationStore.selectedClassGetter.id !== 'monk'">
              {{ $t('character_creation.starting_gold.subheaders.times_by_10') }}
            </span>
          </h2>
        </div>

        <div id="auto-generate-button-area" class="py-4">
          <v-btn
            id="auto-generate-gold-button"
            :title="$t('character_creation.starting_gold.buttons.titles.generate_gold')"
            color="primary"
            @click="generateGold"
          >
            {{ $t('character_creation.starting_gold.buttons.generate_gold') }}
          </v-btn>
        </div>

        <CoinDisplay ref="coinComponent" coin="gold" @coin-input="updateCoinValue" />
      </div>
    </v-card>
  </div>
</template>

<style lang="scss" scoped>
#character-creation-starting-gold-area {
  height: 100%;

  #character-creation-starting-gold {
    height: inherit;

    #empty-area {
      height: inherit;
    }
  }
}
</style>
