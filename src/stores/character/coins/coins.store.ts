import { defineStore } from 'pinia';
import { useCharacterStore } from '../character.store';
import { CoinNameOptions, type CoinName } from '@/types';

export const useCoinsStore = defineStore('coins', {
  persist: {
    storage: sessionStorage,
  },

  state: () => {
    return {
      _maxConversion: 0,
    };
  },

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

    maxConversion: (state): number => {
      return state._maxConversion;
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
      characterStore._currentCharacter.coins.copper = isNaN(value) ? 0 : value;
    },

    setElectrum(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.electrum = isNaN(value) ? 0 : value;
    },

    setGold(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.gold = isNaN(value) ? 0 : value;
    },

    setMaxConversion({ coins, convertTo }: { coins?: CoinName[]; convertTo?: CoinName }): void {
      const characterStore = useCharacterStore();
      this._maxConversion = 0;

      if (coins?.length === 0 || !convertTo) return;

      switch (convertTo) {
        case CoinNameOptions.Copper:
          if (coins?.includes(CoinNameOptions.Silver))
            this._maxConversion += characterStore._currentCharacter.coins.silver * 10;

          if (coins?.includes(CoinNameOptions.Electrum))
            this._maxConversion += characterStore._currentCharacter.coins.electrum * 50;

          if (coins?.includes(CoinNameOptions.Gold))
            this._maxConversion += characterStore._currentCharacter.coins.gold * 100;

          if (coins?.includes(CoinNameOptions.Platinum))
            this._maxConversion += characterStore._currentCharacter.coins.platinum * 1000;
          break;

        case CoinNameOptions.Silver:
          if (coins?.includes(CoinNameOptions.Copper))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.copper / 10);

          if (coins?.includes(CoinNameOptions.Electrum))
            this._maxConversion += characterStore._currentCharacter.coins.electrum * 5;

          if (coins?.includes(CoinNameOptions.Gold))
            this._maxConversion += characterStore._currentCharacter.coins.gold * 10;

          if (coins?.includes(CoinNameOptions.Platinum))
            this._maxConversion += characterStore._currentCharacter.coins.platinum * 100;
          break;

        case CoinNameOptions.Electrum:
          if (coins?.includes(CoinNameOptions.Copper))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.copper / 50);

          if (coins?.includes(CoinNameOptions.Silver))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.silver / 5);

          if (coins?.includes(CoinNameOptions.Gold))
            this._maxConversion += characterStore._currentCharacter.coins.gold * 2;

          if (coins?.includes(CoinNameOptions.Platinum))
            this._maxConversion += characterStore._currentCharacter.coins.platinum * 20;
          break;

        case CoinNameOptions.Gold:
          if (coins?.includes(CoinNameOptions.Copper))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.copper / 100);

          if (coins?.includes(CoinNameOptions.Silver))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.silver / 10);

          if (coins?.includes(CoinNameOptions.Electrum))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.electrum / 2);

          if (coins?.includes(CoinNameOptions.Platinum))
            this._maxConversion += characterStore._currentCharacter.coins.platinum * 10;
          break;

        case CoinNameOptions.Platinum:
          if (coins?.includes(CoinNameOptions.Copper))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.copper / 1000);

          if (coins?.includes(CoinNameOptions.Silver))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.silver / 100);

          if (coins?.includes(CoinNameOptions.Electrum))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.electrum / 20);

          if (coins?.includes(CoinNameOptions.Gold))
            this._maxConversion += Math.floor(characterStore._currentCharacter.coins.gold / 10);
          break;

        default:
          break;
      }
    },

    setPlatinum(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.platinum = isNaN(value) ? 0 : value;
    },

    setSilver(value: number): void {
      const characterStore = useCharacterStore();
      characterStore._currentCharacter.coins.silver = isNaN(value) ? 0 : value;
    },
  },
});
