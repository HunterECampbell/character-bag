<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { mdiDiceD20 } from '@mdi/js';
import { ref } from 'vue';

import MyButtonIcon from '../my-components/MyButtonIcon.vue';
import MyCard from '../my-components/MyCard.vue';
import SvgIcon from '@jamescoyle/vue-icon';

const { t } = useI18n();

const diceOptions: { id: number | 'percent'; title: string }[] = [
  {
    id: 2,
    title: t('dice_types.d2'),
  },
  {
    id: 4,
    title: t('dice_types.d4'),
  },
  {
    id: 6,
    title: t('dice_types.d6'),
  },
  {
    id: 8,
    title: t('dice_types.d8'),
  },
  {
    id: 10,
    title: t('dice_types.d10'),
  },
  {
    id: 12,
    title: t('dice_types.d12'),
  },
  {
    id: 20,
    title: t('dice_types.d20'),
  },
  {
    id: 'percent',
    title: t('dice_types.d%'),
  },
];
const diceType = ref<(number | 'percent')[]>([6]);
const howMany = ref<number[]>([1]);
const showDiceMenu = ref(true); // TODO: Should be false !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

const closeDiceMenu = (): void => {
  showDiceMenu.value = false;
};
const setFirstDiceType = (value: number | 'percent'): void => {
  diceType.value[0] = value;
};
const toggleDiceMenu = (): void => {
  showDiceMenu.value = !showDiceMenu.value;
};
</script>

<template>
  <div class="dice-roller-display">
    <MyCard
      v-if="showDiceMenu"
      v-click-outside="closeDiceMenu"
      class="dice-roller-menu mb-2"
      height="400px"
      width="300px"
    >
      <h1 class="menu-title header">
        {{ $t('character_sheet.dice_roller.title') }}
      </h1>

      <div class="dice-area overflow flex flex-column align-center">
        <div class="dice-type-area flex flex-wrap flex-center-row">
          <MyButtonIcon
            v-for="dice in diceOptions"
            :key="`${dice.id}-0`"
            :class="{ active: dice.id === diceType[0] }"
            class="dice-type-button ma-1"
            @click="setFirstDiceType(dice.id)"
          >
            {{ dice.title }}
          </MyButtonIcon>
        </div>
      </div>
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

  .dice-roller-menu {
    border: solid 4px $primary;

    .dice-area {
      .dice-type-area {
        width: 80%;

        .dice-type-button {
          color: $primary-text;
          background: $primary-background;
          border: none;
          font-size: 18px;

          &:hover {
            background: $primary;
          }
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
</style>
