<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useCharacterStore } from '@/stores/character/character.store';
import { useCoinsStore } from '@/stores/character/coins/coins.store';

import CoinDisplay from '../general/CoinDisplay.vue';

import CoinCopperIcon from '@/assets/svg-components/coin-copper-icon.vue';
import CoinElectrumIcon from '@/assets/svg-components/coin-electrum-icon.vue';
import CoinGoldIcon from '@/assets/svg-components/coin-gold-icon.vue';
import CoinPlatinumIcon from '@/assets/svg-components/coin-platinum-icon.vue';
import CoinSilverIcon from '@/assets/svg-components/coin-silver-icon.vue';
import GeneralAddIcon from '@/assets/svg-components/general-add-icon.vue';
import GeneralConvertIcon from '@/assets/svg-components/general-convert-icon.vue';
import GeneralMinusIcon from '@/assets/svg-components/general-minus-icon.vue';
import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';
import { CoinNameOptions, type CoinDisplayData } from '@/types';

const characterStore = useCharacterStore();
const coinsStore = useCoinsStore();
const { t } = useI18n();

const coinUpdated = ref(0);
const showAddModal = ref(false);
const showConvertModal = ref(false);
const showRemoveModal = ref(false);

const coins: CoinDisplayData[] = [
  {
    id: CoinNameOptions.Copper,
    name: t('character_sheet.coins.copper'),
    abbreviation: t('character_sheet.coins.abbreviated.copper'),
    icon: CoinCopperIcon,
    value: computed((): number => {
      return coinsStore.copper;
    }),
  },
  {
    id: CoinNameOptions.Silver,
    name: t('character_sheet.coins.silver'),
    abbreviation: t('character_sheet.coins.abbreviated.silver'),
    icon: CoinSilverIcon,
    value: computed((): number => {
      return coinsStore.silver;
    }),
  },
  {
    id: CoinNameOptions.Electrum,
    name: t('character_sheet.coins.electrum'),
    abbreviation: t('character_sheet.coins.abbreviated.electrum'),
    icon: CoinElectrumIcon,
    value: computed((): number => {
      return coinsStore.electrum;
    }),
  },
  {
    id: CoinNameOptions.Gold,
    name: t('character_sheet.coins.gold'),
    abbreviation: t('character_sheet.coins.abbreviated.gold'),
    icon: CoinGoldIcon,
    value: computed((): number => {
      return coinsStore.gold;
    }),
  },
  {
    id: CoinNameOptions.Platinum,
    name: t('character_sheet.coins.platinum'),
    abbreviation: t('character_sheet.coins.abbreviated.platinum'),
    icon: CoinPlatinumIcon,
    value: computed((): number => {
      return coinsStore.platinum;
    }),
  },
];

const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const toggleShowAddModal = (): void => {
  showAddModal.value = !showAddModal.value;
};
const toggleShowConvertModal = (): void => {
  showConvertModal.value = !showConvertModal.value;
};
const toggleShowRemoveModal = (): void => {
  showRemoveModal.value = !showRemoveModal.value;
};
const updateCoin = ({ id, value }: { id: string; value: string }): void => {
  switch (id) {
    case CoinNameOptions.Copper:
      coinsStore.setCopper(parseInt(value));
      break;
    case CoinNameOptions.Silver:
      coinsStore.setSilver(parseInt(value));
      break;
    case CoinNameOptions.Electrum:
      coinsStore.setElectrum(parseInt(value));
      break;
    case CoinNameOptions.Gold:
      coinsStore.setGold(parseInt(value));
      break;
    case CoinNameOptions.Platinum:
      coinsStore.setPlatinum(parseInt(value));
      break;
    default:
      break;
  }
};
</script>

<template>
  <section id="coins-area" class="width-100-percent flex-column-center">
    <h1 id="coins-title" class="header my-0">{{ $t('character_sheet.coins.title') }}</h1>

    <div id="coins-buttons-area" class="mt-4">
      <my-button-icon-with-label
        id="convert-button"
        class="coin-button"
        :label="$t('character_sheet.coins.buttons.convert')"
        @click="toggleShowConvertModal"
      >
        <GeneralConvertIcon id="convert-icon" class="button-icon" />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="add-button"
        class="coin-button"
        :label="$t('character_sheet.coins.buttons.add')"
        @click="toggleShowAddModal"
      >
        <GeneralAddIcon id="add-icon" class="button-icon" />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="remove-button"
        class="coin-button"
        :label="$t('character_sheet.coins.buttons.remove')"
        @click="toggleShowRemoveModal"
      >
        <GeneralMinusIcon id="remove-icon" class="button-icon" />
      </my-button-icon-with-label>
    </div>

    <div id="coins-display-area" class="mt-4 flex-center-row flex-wrap">
      <CoinDisplay
        v-for="coin in coins"
        :key="`${coin.id}-${coinUpdated}`"
        class="ma-4"
        :coin-data="coin"
        @blur="
          coinUpdated++;
          saveCharacter();
        "
        @input-update="updateCoin"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
#coins-area {
  .coin-button {
    margin: 16px;

    #convert-icon {
      width: 65px;
    }

    $button-size: 50px;
    .button-icon {
      width: $button-size;
      height: $button-size;
    }
  }
}
</style>
