<script lang="ts" setup>
import { type Component, computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useCharacterStore } from '@/stores/character/character.store';
import { useCoinsStore } from '@/stores/character/coins/coins.store';
import { CoinNameOptions, type CoinDisplayData, type CoinName, type Coins } from '@/types';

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
import MyInput from '@/components/my-components/MyInput.vue';
import MyModal from '../my-components/MyModal.vue';
import { constrainedNumberInput } from '@/utils';

const characterStore = useCharacterStore();
const coinsStore = useCoinsStore();
const { t } = useI18n();

interface CoinSelectionDisplayData {
  id: CoinName;
  name: string;
  abbreviation: string;
  icon: Component;
  value: number;
}

const coinUpdated = ref(0);
const convertToAmount = ref(0);
const convertToAmountUpdate = ref(0);
const selectedCoinAmounts = ref<Coins>({
  copper: 0,
  silver: 0,
  electrum: 0,
  gold: 0,
  platinum: 0,
});
const selectedCoins = ref<CoinName[]>([]);
const selectedConvertTo = ref<CoinName>();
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
const coinSelections = computed((): CoinSelectionDisplayData[] => {
  return [
    {
      id: CoinNameOptions.Copper,
      name: t('character_sheet.coins.copper'),
      abbreviation: t('character_sheet.coins.abbreviated.copper'),
      icon: CoinCopperIcon,
      value: selectedCoinAmounts.value.copper,
    },
    {
      id: CoinNameOptions.Silver,
      name: t('character_sheet.coins.silver'),
      abbreviation: t('character_sheet.coins.abbreviated.silver'),
      icon: CoinSilverIcon,
      value: selectedCoinAmounts.value.silver,
    },
    {
      id: CoinNameOptions.Electrum,
      name: t('character_sheet.coins.electrum'),
      abbreviation: t('character_sheet.coins.abbreviated.electrum'),
      icon: CoinElectrumIcon,
      value: selectedCoinAmounts.value.electrum,
    },
    {
      id: CoinNameOptions.Gold,
      name: t('character_sheet.coins.gold'),
      abbreviation: t('character_sheet.coins.abbreviated.gold'),
      icon: CoinGoldIcon,
      value: selectedCoinAmounts.value.gold,
    },
    {
      id: CoinNameOptions.Platinum,
      name: t('character_sheet.coins.platinum'),
      abbreviation: t('character_sheet.coins.abbreviated.platinum'),
      icon: CoinPlatinumIcon,
      value: selectedCoinAmounts.value.platinum,
    },
  ];
});

const addCoins = (): void => {
  coinsStore.addCoins(selectedCoinAmounts.value);
  saveCharacter();
  toggleShowAddModal();
  resetSelectedCoinAmounts();
};
const cancelAddCoins = (): void => {
  toggleShowAddModal();
  resetSelectedCoinAmounts();
};
const cancelConvertCoins = (): void => {
  toggleShowConvertModal();
};
const cancelRemoveCoins = (): void => {
  toggleShowRemoveModal();
  resetSelectedCoinAmounts();
};
const convertCoins = (): void => {
  coinsStore.convertCoins({
    coins: selectedCoins.value,
    convertTo: selectedConvertTo.value as CoinName,
  });
  saveCharacter();
  toggleShowConvertModal();
  selectedCoins.value = [];
  selectedConvertTo.value = '' as CoinName;
};
const updateConvertToAmount = (value: number): void => {
  convertToAmount.value = isNaN(value) ? 0 : constrainedNumberInput({ value });
  if (convertToAmount.value > coinsStore.maxConversion)
    convertToAmount.value = coinsStore.maxConversion;
};
const removeCoins = (): void => {
  coinsStore.removeCoins(selectedCoinAmounts.value);
  saveCharacter();
  toggleShowRemoveModal();
  resetSelectedCoinAmounts();
};
const resetSelectedCoinAmounts = (): void => {
  selectedCoinAmounts.value = { copper: 0, silver: 0, electrum: 0, gold: 0, platinum: 0 };
};
const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const toggleShowAddModal = (): void => {
  showAddModal.value = !showAddModal.value;
};
const toggleShowConvertModal = (): void => {
  showConvertModal.value = !showConvertModal.value;

  selectedCoins.value = [];
  selectedConvertTo.value = '' as CoinName;
  coinsStore.setMaxConversion({
    coins: selectedCoins.value,
    convertTo: selectedConvertTo.value,
  });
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
const updateSelectedCoinAmounts = (selectedCoins: { id: CoinName; value: string }): void => {
  selectedCoinAmounts.value[selectedCoins.id] = isNaN(parseInt(selectedCoins.value))
    ? 0
    : parseInt(selectedCoins.value);
};
const updateSelectedCoins = (coin: CoinName): void => {
  selectedCoins.value.includes(coin)
    ? selectedCoins.value.splice(selectedCoins.value.indexOf(coin), 1)
    : selectedCoins.value.push(coin);
};
const updateSelectedConvertTo = (coin: CoinName): void => {
  selectedConvertTo.value = coin;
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

    <my-modal
      v-if="showConvertModal"
      id="convert-modal"
      class="modal"
      width="80%"
      :disable-finish-button="!selectedCoins.length || !selectedConvertTo"
      :finish-button-label="$t('character_sheet.coins.convert_modal.buttons.convert')"
      @click-outside="cancelConvertCoins"
      @cancel-click="cancelConvertCoins"
      @finish-click="convertCoins"
    >
      <GeneralConvertIcon id="modal-convert-icon" class="modal-icon mx-auto mb-2" />
      <h1 id="convert-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.coins.convert_modal.title') }}
      </h1>

      <div
        id="convert-coins-display-area"
        class="modal-coins-display-area mt-4 overflow flex-center-row flex-wrap"
      >
        <div
          id="select-from-coins-display-area"
          class="width-100-percent flex-center-column flex-wrap"
        >
          <h2 id="select-from-title" class="modal-subheader">
            {{ $t('character_sheet.coins.convert_modal.select_from') }}
          </h2>

          <div class="basic-coin-display-area flex-center-row flex-wrap">
            <div v-for="coin in coins" :key="coin.id" class="basic-coin-display mx-2">
              <p class="basic-coin-title pb-2">{{ coin.name }}</p>

              <button
                class="basic-coin-button transition rounded flex-center-row"
                :class="{ selected: selectedCoins.includes(coin.id) }"
                @click="
                  updateSelectedCoins(coin.id);
                  coinsStore.setMaxConversion({
                    coins: selectedCoins,
                    convertTo: selectedConvertTo,
                  });
                "
                @keydown.enter="
                  updateSelectedCoins(coin.id);
                  coinsStore.setMaxConversion({
                    coins: selectedCoins,
                    convertTo: selectedConvertTo,
                  });
                "
              >
                <component :is="coin.icon" class="basic-coin-icon" />
              </button>
            </div>
          </div>
        </div>

        <div
          id="convert-to-coins-display-area"
          class="width-100-percent flex-center-column flex-wrap"
        >
          <h2 id="convert-to-title" class="modal-subheader">
            {{ $t('character_sheet.coins.convert_modal.convert_to') }}
          </h2>

          <div class="basic-coin-display-area flex-center-row flex-wrap">
            <div v-for="coin in coins" :key="coin.id" class="basic-coin-display mx-2">
              <p class="basic-coin-title pb-2">{{ coin.name }}</p>

              <button
                class="basic-coin-button transition rounded flex-center-row"
                :class="{ selected: selectedConvertTo === coin.id }"
                @click="
                  updateSelectedConvertTo(coin.id);
                  coinsStore.setMaxConversion({
                    coins: selectedCoins,
                    convertTo: selectedConvertTo,
                  });
                "
                @keydown.enter="
                  updateSelectedConvertTo(coin.id);
                  coinsStore.setMaxConversion({
                    coins: selectedCoins,
                    convertTo: selectedConvertTo,
                  });
                "
              >
                <component :is="coin.icon" class="basic-coin-icon" />
              </button>
            </div>
          </div>
        </div>

        <div id="convert-how-much-area" class="width-100-percent flex-center-column">
          <h2 id="convert-how-much-title" class="modal-subheader">
            {{ $t('character_sheet.coins.convert_modal.convert_how_much') }}
          </h2>
          <p class="basic-coin-title">
            {{ $t('character_sheet.coins.convert_modal.convert_message_1') }}
            {{
              selectedConvertTo
                ? $t(`character_sheet.coins.abbreviated.${selectedConvertTo}`)
                : $t('character_sheet.coins.convert_modal.coins')
            }}
            {{ $t('character_sheet.coins.convert_modal.convert_message_2') }}
            ({{ $t('character_sheet.coins.convert_modal.max') }}
            {{ coinsStore.maxConversion }}
            {{
              selectedConvertTo
                ? $t(`character_sheet.coins.abbreviated.${selectedConvertTo}`)
                : $t('character_sheet.coins.convert_modal.coins')
            }})
          </p>

          <my-input
            id="convert-how-much-input"
            :key="convertToAmountUpdate"
            :value="convertToAmount.toString()"
            class="mt-2"
            type="number"
            min="0"
            :max="coinsStore.maxConversion.toString()"
            large
            @blur="
              convertToAmountUpdate++;
              updateConvertToAmount(parseInt($event));
            "
          />
        </div>
      </div>
    </my-modal>

    <my-modal
      v-if="showAddModal"
      id="add-modal"
      class="modal"
      width="80%"
      :finish-button-label="$t('character_sheet.coins.add_modal.buttons.add')"
      @click-outside="cancelAddCoins"
      @cancel-click="cancelAddCoins"
      @finish-click="addCoins"
    >
      <GeneralAddIcon id="modal-add-icon" class="modal-icon mx-auto mb-2" />
      <h1 id="add-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.coins.add_modal.title') }}
      </h1>

      <div
        id="add-coins-display-area"
        class="modal-coins-display-area mt-4 overflow flex-center-row flex-wrap"
      >
        <CoinDisplay
          v-for="coin in coinSelections"
          :key="`${coin.id}-${coinUpdated}`"
          class="ma-4"
          :coin-data="coin"
          min="0"
          :use-store-values="false"
          @blur="coinUpdated++"
          @input-update="updateSelectedCoinAmounts"
        />
      </div>
    </my-modal>

    <my-modal
      v-if="showRemoveModal"
      id="remove-modal"
      class="modal"
      width="80%"
      :finish-button-label="$t('character_sheet.coins.remove_modal.buttons.remove')"
      @click-outside="cancelRemoveCoins"
      @cancel-click="cancelRemoveCoins"
      @finish-click="removeCoins"
    >
      <GeneralMinusIcon id="modal-remove-icon" class="modal-icon mx-auto mt-2 mb-5" />
      <h1 id="remove-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.coins.remove_modal.title') }}
      </h1>

      <div
        id="remove-coins-display-area"
        class="modal-coins-display-area mt-4 overflow flex-center-row flex-wrap"
      >
        <CoinDisplay
          v-for="coin in coinSelections"
          :key="`${coin.id}-${coinUpdated}`"
          class="ma-4"
          :coin-data="coin"
          min="0"
          :use-store-values="false"
          @blur="coinUpdated++"
          @input-update="updateSelectedCoinAmounts"
        />
      </div>
    </my-modal>
  </section>
</template>

<style lang="scss" scoped>
#coins-area {
  .modal {
    position: absolute;
    top: 0;
    left: 0;

    .modal-subheader {
      font-size: 32px;
      margin-bottom: 12px;
    }

    .modal-icon {
      width: 65px;
    }

    .modal-coins-display-area {
      max-height: 70%;
    }

    .basic-coin-title {
      margin: 0;
      font-size: 20px;
    }

    $basic-coin-button-size: 150px;
    .basic-coin-button {
      &:hover {
        @extend .cursor-hover;

        border: solid 3px $primary;
      }

      height: $basic-coin-button-size;
      width: $basic-coin-button-size;
      background: $primary-background;
      border: solid 3px transparent;

      .basic-coin-icon {
        width: 100px;
        fill: $primary-text;
      }
    }
    .selected {
      border-color: $primary !important;
    }
  }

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

  #convert-how-much-area {
    #convert-how-much-input {
      max-width: 250px;
    }
  }
}
</style>
