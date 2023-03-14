import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { CoinNameOptions, type CoinName } from '@/types';

export interface CoinsStoreState {
  _copper: number;
  _electrum: number;
  _gold: number;
  _platinum: number;
  _silver: number;
}
export const initialState: CoinsStoreState = {
  _copper: 0,
  _electrum: 0,
  _gold: 0,
  _platinum: 0,
  _silver: 0,
};

export const useCoinsStore = defineStore('coins', {
  persist: {
    storage: sessionStorage,
  },

  state: (): CoinsStoreState => initialState,

  getters: {
    copper: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.coins.copper;
    },

    electrum: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.coins.electrum;
    },

    gold: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.coins.gold;
    },

    platinum: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.coins.platinum;
    },

    silver: (): number => {
      const characterStore = useCharacterStore();
      return characterStore._currentCharacter.coins.silver;
    },
  },

  actions: {
    // TODO: Convert decimals to whole numbers
    addCoins({
      copper,
      electrum,
      gold,
      platinum,
      silver,
    }: {
      copper?: number;
      electrum?: number;
      gold?: number;
      platinum?: number;
      silver?: number;
    }): void {
      const characterStore = useCharacterStore();

      if (copper) characterStore._currentCharacter.coins.copper += copper;
      if (electrum) characterStore._currentCharacter.coins.electrum += electrum;
      if (gold) characterStore._currentCharacter.coins.gold += gold;
      if (platinum) characterStore._currentCharacter.coins.platinum += platinum;
      if (silver) characterStore._currentCharacter.coins.silver += silver;
    },

    convertCoins({ coins, convertTo }: { coins: CoinName[]; convertTo: CoinName }): void {
      const characterStore = useCharacterStore();

      switch (convertTo) {
        case CoinNameOptions.Copper:
          if (coins.includes(CoinNameOptions.Silver)) {
            characterStore._currentCharacter.coins.copper +=
              characterStore._currentCharacter.coins.silver * 10;
            characterStore._currentCharacter.coins.silver = 0;
          }

          if (coins.includes(CoinNameOptions.Electrum)) {
            characterStore._currentCharacter.coins.copper +=
              characterStore._currentCharacter.coins.electrum * 50;
            characterStore._currentCharacter.coins.electrum = 0;
          }

          if (coins.includes(CoinNameOptions.Gold)) {
            characterStore._currentCharacter.coins.copper +=
              characterStore._currentCharacter.coins.gold * 100;
            characterStore._currentCharacter.coins.gold = 0;
          }

          if (coins.includes(CoinNameOptions.Platinum)) {
            characterStore._currentCharacter.coins.copper +=
              characterStore._currentCharacter.coins.platinum * 1000;
            characterStore._currentCharacter.coins.platinum = 0;
          }
          break;

        case CoinNameOptions.Silver:
          if (coins.includes(CoinNameOptions.Copper)) {
            characterStore._currentCharacter.coins.silver += Math.floor(
              characterStore._currentCharacter.coins.copper / 10,
            );
            characterStore._currentCharacter.coins.copper %= 10;
          }

          if (coins.includes(CoinNameOptions.Electrum)) {
            characterStore._currentCharacter.coins.silver +=
              characterStore._currentCharacter.coins.electrum * 5;
            characterStore._currentCharacter.coins.electrum = 0;
          }

          if (coins.includes(CoinNameOptions.Gold)) {
            characterStore._currentCharacter.coins.silver +=
              characterStore._currentCharacter.coins.gold * 10;
            characterStore._currentCharacter.coins.gold = 0;
          }

          if (coins.includes(CoinNameOptions.Platinum)) {
            characterStore._currentCharacter.coins.silver +=
              characterStore._currentCharacter.coins.platinum * 100;
            characterStore._currentCharacter.coins.platinum = 0;
          }
          break;

        case CoinNameOptions.Electrum:
          if (coins.includes(CoinNameOptions.Copper)) {
            characterStore._currentCharacter.coins.electrum += Math.floor(
              characterStore._currentCharacter.coins.copper / 50,
            );
            characterStore._currentCharacter.coins.copper %= 50;
          }

          if (coins.includes(CoinNameOptions.Silver)) {
            characterStore._currentCharacter.coins.electrum += Math.floor(
              characterStore._currentCharacter.coins.silver / 5,
            );
            characterStore._currentCharacter.coins.silver %= 5;
          }

          if (coins.includes(CoinNameOptions.Gold)) {
            characterStore._currentCharacter.coins.electrum +=
              characterStore._currentCharacter.coins.gold * 2;
            characterStore._currentCharacter.coins.gold = 0;
          }

          if (coins.includes(CoinNameOptions.Platinum)) {
            characterStore._currentCharacter.coins.electrum +=
              characterStore._currentCharacter.coins.platinum * 20;
            characterStore._currentCharacter.coins.platinum = 0;
          }
          break;

        case CoinNameOptions.Gold:
          if (coins.includes(CoinNameOptions.Copper)) {
            characterStore._currentCharacter.coins.gold += Math.floor(
              characterStore._currentCharacter.coins.copper / 100,
            );
            characterStore._currentCharacter.coins.copper %= 100;
          }

          if (coins.includes(CoinNameOptions.Silver)) {
            characterStore._currentCharacter.coins.gold += Math.floor(
              characterStore._currentCharacter.coins.silver / 10,
            );
            characterStore._currentCharacter.coins.silver %= 10;
          }

          if (coins.includes(CoinNameOptions.Electrum)) {
            characterStore._currentCharacter.coins.gold += Math.floor(
              characterStore._currentCharacter.coins.electrum / 2,
            );
            characterStore._currentCharacter.coins.electrum %= 2;
          }

          if (coins.includes(CoinNameOptions.Platinum)) {
            characterStore._currentCharacter.coins.gold +=
              characterStore._currentCharacter.coins.platinum * 10;
            characterStore._currentCharacter.coins.platinum = 0;
          }
          break;

        case CoinNameOptions.Platinum:
          if (coins.includes(CoinNameOptions.Copper)) {
            characterStore._currentCharacter.coins.platinum += Math.floor(
              characterStore._currentCharacter.coins.copper / 1000,
            );
            characterStore._currentCharacter.coins.copper %= 1000;
          }

          if (coins.includes(CoinNameOptions.Silver)) {
            characterStore._currentCharacter.coins.platinum += Math.floor(
              characterStore._currentCharacter.coins.silver / 100,
            );
            characterStore._currentCharacter.coins.silver %= 100;
          }

          if (coins.includes(CoinNameOptions.Electrum)) {
            characterStore._currentCharacter.coins.platinum += Math.floor(
              characterStore._currentCharacter.coins.electrum / 20,
            );
            characterStore._currentCharacter.coins.electrum %= 20;
          }

          if (coins.includes(CoinNameOptions.Gold)) {
            characterStore._currentCharacter.coins.platinum += Math.floor(
              characterStore._currentCharacter.coins.gold / 10,
            );
            characterStore._currentCharacter.coins.gold %= 10;
          }
          break;

        default:
          break;
      }
    },

    removeCoins({
      copper,
      electrum,
      gold,
      platinum,
      silver,
    }: {
      copper?: number;
      electrum?: number;
      gold?: number;
      platinum?: number;
      silver?: number;
    }): void {
      const characterStore = useCharacterStore();

      if (copper) characterStore._currentCharacter.coins.copper -= copper;
      if (electrum) characterStore._currentCharacter.coins.electrum -= electrum;
      if (gold) characterStore._currentCharacter.coins.gold -= gold;
      if (platinum) characterStore._currentCharacter.coins.platinum -= platinum;
      if (silver) characterStore._currentCharacter.coins.silver -= silver;
    },

    setCopper(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.copper = value;
    },

    setElectrum(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.electrum = value;
    },

    setGold(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.gold = value;
    },

    setPlatinum(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.platinum = value;
    },

    setSilver(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.silver = value;
    },
  },
});
