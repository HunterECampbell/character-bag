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

    convertCoins({
      convertTo,
      convertAmount,
    }: {
      convertTo: CoinName;
      convertAmount: number;
    }): void {
      const characterStore = useCharacterStore();

      let total = 0;

      switch (convertTo) {
        case CoinNameOptions.Copper:
          while (total < convertAmount && characterStore._currentCharacter.coins.silver > 0) {
            total += 10;
            characterStore._currentCharacter.coins.silver--;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.electrum > 0) {
            total += 50;
            characterStore._currentCharacter.coins.electrum--;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.gold > 0) {
            total += 100;
            characterStore._currentCharacter.coins.gold--;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.platinum > 0) {
            total += 1000;
            characterStore._currentCharacter.coins.platinum--;
          }
          characterStore._currentCharacter.coins.copper += total;
          break;

        case CoinNameOptions.Silver:
          while (total < convertAmount && characterStore._currentCharacter.coins.copper >= 10) {
            total += 1;
            characterStore._currentCharacter.coins.copper -= 10;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.electrum > 0) {
            total += 5;
            characterStore._currentCharacter.coins.electrum--;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.gold > 0) {
            total += 10;
            characterStore._currentCharacter.coins.gold--;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.platinum > 0) {
            total += 100;
            characterStore._currentCharacter.coins.platinum--;
          }
          characterStore._currentCharacter.coins.silver += total;
          break;

        case CoinNameOptions.Electrum:
          while (total < convertAmount && characterStore._currentCharacter.coins.copper >= 50) {
            total += 1;
            characterStore._currentCharacter.coins.copper -= 50;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.silver >= 5) {
            total += 1;
            characterStore._currentCharacter.coins.silver -= 5;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.gold > 0) {
            total += 2;
            characterStore._currentCharacter.coins.gold--;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.platinum > 0) {
            total += 20;
            characterStore._currentCharacter.coins.platinum--;
          }
          characterStore._currentCharacter.coins.electrum += total;
          break;

        case CoinNameOptions.Gold:
          while (total < convertAmount && characterStore._currentCharacter.coins.copper >= 100) {
            total += 1;
            characterStore._currentCharacter.coins.copper -= 100;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.silver >= 10) {
            total += 1;
            characterStore._currentCharacter.coins.silver -= 10;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.electrum >= 2) {
            total += 1;
            characterStore._currentCharacter.coins.electrum -= 2;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.platinum > 0) {
            total += 10;
            characterStore._currentCharacter.coins.platinum--;
          }
          characterStore._currentCharacter.coins.gold += total;
          break;

        case CoinNameOptions.Platinum:
          while (total < convertAmount && characterStore._currentCharacter.coins.copper >= 1000) {
            total += 1;
            characterStore._currentCharacter.coins.copper -= 1000;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.silver >= 100) {
            total += 1;
            characterStore._currentCharacter.coins.silver -= 100;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.electrum >= 20) {
            total += 1;
            characterStore._currentCharacter.coins.electrum -= 20;
          }
          while (total < convertAmount && characterStore._currentCharacter.coins.gold >= 10) {
            total += 1;
            characterStore._currentCharacter.coins.gold -= 10;
          }
          characterStore._currentCharacter.coins.platinum += total;
          break;

        default:
          break;
      }

      // switch (convertTo) {
      //   case CoinNameOptions.Copper:
      //     if (coins.includes(CoinNameOptions.Silver)) {
      //       while (total + 10 <= convertMax && characterStore._currentCharacter.coins.silver > 0) {
      //         total += 10;
      //         characterStore._currentCharacter.coins.silver--;
      //       }
      //       characterStore._currentCharacter.coins.copper += total;
      //     }

      //     if (coins.includes(CoinNameOptions.Electrum)) {
      //       while (
      //         total + 50 <= convertMax &&
      //         characterStore._currentCharacter.coins.electrum > 0
      //       ) {
      //         total += 50;
      //         characterStore._currentCharacter.coins.electrum--;
      //       }
      //       characterStore._currentCharacter.coins.copper += total;
      //     }

      //     if (coins.includes(CoinNameOptions.Gold)) {
      //       while (total + 100 <= convertMax && characterStore._currentCharacter.coins.gold > 0) {
      //         total += 100;
      //         characterStore._currentCharacter.coins.gold--;
      //       }
      //       characterStore._currentCharacter.coins.copper += total;
      //     }

      //     if (coins.includes(CoinNameOptions.Platinum)) {
      //       while (
      //         total + 100 <= convertMax &&
      //         characterStore._currentCharacter.coins.platinum > 0
      //       ) {
      //         total += 1000;
      //         characterStore._currentCharacter.coins.platinum--;
      //       }
      //       characterStore._currentCharacter.coins.copper += total;
      //     }
      //     break;

      //   case CoinNameOptions.Silver:
      //     if (coins.includes(CoinNameOptions.Copper)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.copper >= 10) {
      //         characterStore._currentCharacter.coins.silver++;
      //         characterStore._currentCharacter.coins.copper -= 10;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Electrum)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.electrum > 0) {
      //         characterStore._currentCharacter.coins.silver += 5;
      //         characterStore._currentCharacter.coins.electrum--;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Gold)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.gold > 0) {
      //         characterStore._currentCharacter.coins.silver += 10;
      //         characterStore._currentCharacter.coins.gold--;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Platinum)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.platinum > 0) {
      //         characterStore._currentCharacter.coins.silver += 100;
      //         characterStore._currentCharacter.coins.platinum--;
      //         count++;
      //       }
      //     }
      //     break;

      //   case CoinNameOptions.Electrum:
      //     if (coins.includes(CoinNameOptions.Copper)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.copper >= 50) {
      //         characterStore._currentCharacter.coins.electrum++;
      //         characterStore._currentCharacter.coins.copper -= 50;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Silver)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.silver >= 5) {
      //         characterStore._currentCharacter.coins.electrum++;
      //         characterStore._currentCharacter.coins.silver -= 5;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Gold)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.gold > 0) {
      //         characterStore._currentCharacter.coins.electrum += 2;
      //         characterStore._currentCharacter.coins.gold--;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Platinum)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.platinum > 0) {
      //         characterStore._currentCharacter.coins.electrum += 20;
      //         characterStore._currentCharacter.coins.platinum--;
      //         count++;
      //       }
      //     }
      //     break;

      //   case CoinNameOptions.Gold:
      //     if (coins.includes(CoinNameOptions.Copper)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.copper >= 100) {
      //         characterStore._currentCharacter.coins.gold++;
      //         characterStore._currentCharacter.coins.copper -= 100;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Silver)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.silver >= 10) {
      //         characterStore._currentCharacter.coins.gold++;
      //         characterStore._currentCharacter.coins.silver -= 10;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Electrum)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.electrum >= 2) {
      //         characterStore._currentCharacter.coins.gold++;
      //         characterStore._currentCharacter.coins.electrum -= 2;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Platinum)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.platinum > 0) {
      //         characterStore._currentCharacter.coins.gold += 10;
      //         characterStore._currentCharacter.coins.platinum--;
      //         count++;
      //       }
      //     }
      //     break;

      //   case CoinNameOptions.Platinum:
      //     if (coins.includes(CoinNameOptions.Copper)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.copper >= 1000) {
      //         characterStore._currentCharacter.coins.platinum++;
      //         characterStore._currentCharacter.coins.copper -= 1000;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Silver)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.silver >= 100) {
      //         characterStore._currentCharacter.coins.platinum++;
      //         characterStore._currentCharacter.coins.silver -= 100;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Electrum)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.electrum >= 20) {
      //         characterStore._currentCharacter.coins.platinum++;
      //         characterStore._currentCharacter.coins.electrum -= 20;
      //         count++;
      //       }
      //     }

      //     if (coins.includes(CoinNameOptions.Gold)) {
      //       while (count < convertMax && characterStore._currentCharacter.coins.gold >= 10) {
      //         characterStore._currentCharacter.coins.platinum++;
      //         characterStore._currentCharacter.coins.gold -= 10;
      //         count++;
      //       }
      //     }
      //     break;

      //   default:
      //     break;
      // }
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

    setMaxConversion(convertTo?: CoinName): void {
      const characterStore = useCharacterStore();
      this._maxConversion = 0;

      if (!convertTo) return;

      const conversions: { [key: string]: number } = {
        [CoinNameOptions.Copper]:
          characterStore._currentCharacter.coins.silver * 10 +
          characterStore._currentCharacter.coins.electrum * 50 +
          characterStore._currentCharacter.coins.gold * 100 +
          characterStore._currentCharacter.coins.platinum * 1000,
        [CoinNameOptions.Silver]:
          Math.floor(characterStore._currentCharacter.coins.copper / 10) +
          characterStore._currentCharacter.coins.electrum * 5 +
          characterStore._currentCharacter.coins.gold * 10 +
          characterStore._currentCharacter.coins.platinum * 100,
        [CoinNameOptions.Electrum]:
          Math.floor(characterStore._currentCharacter.coins.copper / 50) +
          Math.floor(characterStore._currentCharacter.coins.silver / 5) +
          characterStore._currentCharacter.coins.gold * 2 +
          characterStore._currentCharacter.coins.platinum * 20,
        [CoinNameOptions.Gold]:
          Math.floor(characterStore._currentCharacter.coins.copper / 100) +
          Math.floor(characterStore._currentCharacter.coins.silver / 10) +
          Math.floor(characterStore._currentCharacter.coins.electrum / 2) +
          characterStore._currentCharacter.coins.platinum * 10,
        [CoinNameOptions.Platinum]:
          Math.floor(characterStore._currentCharacter.coins.copper / 1000) +
          Math.floor(characterStore._currentCharacter.coins.silver / 100) +
          Math.floor(characterStore._currentCharacter.coins.electrum / 20) +
          Math.floor(characterStore._currentCharacter.coins.gold / 10),
      };

      this._maxConversion = conversions[convertTo];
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
