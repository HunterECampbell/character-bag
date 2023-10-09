<script lang="ts" setup>
import { mdiDiceD20 } from '@mdi/js';
import { useDiceStore } from '@/stores/dice/dice.store';
import { constrainedNumberInput } from '@/utils';
import { onMounted, ref } from 'vue';

import MyButton from '../my-components/MyButton.vue';
import MyButtonIcon from '../my-components/MyButtonIcon.vue';
import MyCard from '../my-components/MyCard.vue';
import MyInput from '../my-components/MyInput.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';
import MyToggle from '../my-components/MyToggle.vue';
import SvgIcon from '@jamescoyle/vue-icon';

const diceStore = useDiceStore();

onMounted(() => {
  updateMaxRollValue();
});

const howMany = ref<[number, number]>([1, 0]);
const howManyUpdate = ref(0);
const diceType = ref<[number | '%', number | '%']>([20, 0]);
const diceTypeUpdate = ref(0);
const maxRollValue = ref(0);
const maxRollValueUpdated = ref(0);
const originalDiceType = ref(diceType.value[0]);
const recentlyClosed = ref(false);
const rolledValue = ref(0);
const showDiceMenu = ref(false);
const usePercentDie = ref(false);

const closeDiceMenu = (): void => {
  recentlyClosed.value = true;

  showDiceMenu.value = false;
  resetEverything();

  setTimeout(() => {
    recentlyClosed.value = false;
  }, 100);
};
const resetEverything = (): void => {
  howMany.value = [1, 0];
  diceType.value = [20, 0];
  maxRollValue.value = 0;
  originalDiceType.value = diceType.value[0];
  rolledValue.value = 0;
  usePercentDie.value = false;
  updateMaxRollValue();
};
const rollDice = (): void => {
  const firstResult = usePercentDie.value
    ? diceStore.rollPercentDice(howMany.value[0])
    : diceStore.rollDice({ howMany: howMany.value[0], diceType: diceType.value[0] as number });
  const secondResult = diceStore.rollDice({
    howMany: howMany.value[1],
    diceType: diceType.value[1] as number,
  });

  rolledValue.value = firstResult + secondResult;
};
const setDiceTypeAtIndex = ({ index, type }: { index: 0 | 1; type: number | '%' }): void => {
  if (type === '%') {
    if (diceType.value[0] !== '%') originalDiceType.value = diceType.value[0];
    diceType.value[index] = usePercentDie.value ? type : originalDiceType.value;
  } else {
    diceType.value[index] = isNaN(type)
      ? 0
      : constrainedNumberInput({ value: type, min: 0, max: 1000 });
  }

  diceTypeUpdate.value++;
  updateMaxRollValue();
};
const setHowManyAtIndex = ({ index, howManyDice }: { index: 0 | 1; howManyDice: number }): void => {
  howMany.value[index] = isNaN(howManyDice)
    ? 0
    : constrainedNumberInput({ value: howManyDice, min: 0, max: 1000 });

  howManyUpdate.value++;
  updateMaxRollValue();
};
const setUsePercentDie = (value: boolean): void => {
  usePercentDie.value = value;
};
const toggleDiceMenu = (): void => {
  if (!recentlyClosed.value) {
    showDiceMenu.value = !showDiceMenu.value;
    resetEverything();
  }
};
const updateMaxRollValue = (): void => {
  const maxPercentValue = 100 * howMany.value[0];

  const maxFirstValue = usePercentDie.value
    ? maxPercentValue
    : howMany.value[0] * (diceType.value[0] as number);
  const maxSecondValue = howMany.value[1] * (diceType.value[1] as number);

  maxRollValue.value = maxFirstValue + maxSecondValue;
  rolledValue.value = 0;
  maxRollValueUpdated.value++;
};
</script>

<template>
  <div class="dice-roller-display">
    <MyCard
      v-if="showDiceMenu"
      v-click-outside="closeDiceMenu"
      class="dice-roller-menu mb-2"
      height="500px"
      width="300px"
    >
      <h1 class="menu-title header mb-2">
        {{ $t('character_sheet.dice_roller.title') }}
      </h1>

      <div class="dice-area flex flex-column">
        <div class="dice flex-center-row">
          <MyInput
            :key="howManyUpdate"
            class="dice-input how-many"
            type="number"
            min="0"
            max="1000"
            :title="$t('character_sheet.dice_roller.inputs.first.how_many')"
            :value="howMany[0].toString()"
            large
            @blur="setHowManyAtIndex({ index: 0, howManyDice: parseInt($event) })"
          />
          <p class="dice-abbreviation px-2">{{ $t('dice_types.dice_abbreviation') }}</p>
          <MyInput
            :key="diceTypeUpdate"
            class="dice-input dice-type"
            :type="usePercentDie ? 'text' : 'number'"
            min="0"
            max="1000"
            :disabled="usePercentDie"
            :title="$t('character_sheet.dice_roller.inputs.first.dice_type')"
            :value="diceType[0].toString()"
            large
            @blur="setDiceTypeAtIndex({ index: 0, type: parseInt($event) })"
          />
        </div>

        <MyToggle
          class="percent-toggle mt-1"
          :toggled-on="usePercentDie"
          :name="$t('character_sheet.dice_roller.inputs.toggle')"
          @change="
            setUsePercentDie($event);
            setDiceTypeAtIndex({ index: 0, type: '%' });
          "
        />

        <div class="dice mt-3 flex-center-row">
          <MyInput
            :key="howManyUpdate"
            class="dice-input how-many"
            type="number"
            min="0"
            max="1000"
            :title="$t('character_sheet.dice_roller.inputs.second.how_many')"
            :value="howMany[1].toString()"
            large
            @blur="setHowManyAtIndex({ index: 1, howManyDice: parseInt($event) })"
          />
          <p class="dice-abbreviation px-2">{{ $t('dice_types.dice_abbreviation') }}</p>
          <MyInput
            :key="diceTypeUpdate"
            class="dice-input dice-type"
            type="number"
            min="0"
            max="1000"
            :title="$t('character_sheet.dice_roller.inputs.second.dice_type')"
            :value="diceType[1].toString()"
            large
            @blur="setDiceTypeAtIndex({ index: 1, type: parseInt($event) })"
          />
        </div>
      </div>

      <MyButton class="roll-button mt-4" width="150px" @click="rollDice">
        {{ $t('character_sheet.dice_roller.roll') }}
      </MyButton>
      <p class="max-roll mt-2 mb-n1">
        {{ $t('character_sheet.dice_roller.max') }} {{ maxRollValue }}
      </p>

      <MyProgressCircular
        :key="maxRollValueUpdated"
        class="roll-progress pb-4"
        :display-value="rolledValue"
        :progress="rolledValue / maxRollValue"
      />
    </MyCard>

    <MyButtonIcon
      :class="{ active: showDiceMenu }"
      class="open-menu-button raised"
      @click="toggleDiceMenu"
    >
      <SvgIcon class="dice-icon" type="mdi" :path="mdiDiceD20" />
    </MyButtonIcon>
  </div>
</template>

<style lang="scss" scoped>
$footer-size: 64px;

.active {
  background: $primary !important;
}

.dice-roller-display {
  position: fixed;
  bottom: calc($footer-size + 44px);
  z-index: 2;

  .dice-roller-menu {
    border: solid 4px $primary;

    .dice-area {
      .dice {
        width: 100%;
        height: 48px;

        .dice-input {
          width: 100px;
        }

        .dice-abbreviation {
          font-size: 24px;
        }

        .percent-toggle {
          align-self: flex-end;
        }
      }
    }
  }

  .open-menu-button {
    $menu-button-size: 56px;

    min-width: $menu-button-size;
    min-height: $menu-button-size;

    .dice-icon {
      $icon-size: 36px;

      color: $primary-text;
      width: $icon-size;
      height: $icon-size;
    }
  }
}

@media (max-width: $tablet) {
  .dice-roller-display {
    bottom: calc($footer-size + 36px);
  }
}

@media (max-width: $phone) {
  .dice-roller-display {
    bottom: calc($footer-size + 32px);
  }
}

@media (max-height: 750px) {
  .dice-roller-menu {
    overflow: auto;
    height: 400px !important;
  }
}

@media (max-height: 400px) {
  .dice-roller-display {
    display: none;
  }
}
</style>
