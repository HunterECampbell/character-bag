import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useCoinsStore } from '../coins.store';
import { CoinNameOptions } from '@/types';

describe('stores/coins/coins.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#state', () => {
    it('Has expected initial state', () => {
      const coinsStore = useCoinsStore();

      expect(coinsStore.$state).toEqual({
        _maxConversion: 0,
      });
    });
  });

  describe('#getters', () => {
    describe('#copper', () => {
      it("Returns #character state's #_currentCharacter.coins.copper", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.copper = 10;

        expect(coinsStore.copper).toBe(characterStore.$state._currentCharacter.coins.copper);
      });
    });

    describe('#electrum', () => {
      it("Returns #character state's #_currentCharacter.coins.electrum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.electrum = 10;

        expect(coinsStore.electrum).toBe(characterStore.$state._currentCharacter.coins.electrum);
      });
    });

    describe('#gold', () => {
      it("Returns #character state's #_currentCharacter.coins.gold", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.gold = 10;

        expect(coinsStore.gold).toBe(characterStore.$state._currentCharacter.coins.gold);
      });
    });

    describe('#maxConversion', () => {
      it("Returns #state's #_maxConversion", () => {
        const coinsStore = useCoinsStore();
        coinsStore._maxConversion = 15;

        expect(coinsStore.maxConversion).toBe(coinsStore._maxConversion);
      });
    });

    describe('#platinum', () => {
      it("Returns #character state's #_currentCharacter.coins.platinum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.platinum = 10;

        expect(coinsStore.platinum).toBe(characterStore.$state._currentCharacter.coins.platinum);
      });
    });

    describe('#silver', () => {
      it("Returns #character state's #_currentCharacter.coins.silver", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.silver = 10;

        expect(coinsStore.silver).toBe(characterStore.$state._currentCharacter.coins.silver);
      });
    });
  });

  describe('#actions', () => {
    describe('#addCoins', () => {
      it("Adds copper to #character state's #_currentCharacter.coins.copper", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalCopper = 5;
        characterStore.$state._currentCharacter.coins.copper = originalCopper;
        const newCopper = 10;

        coinsStore.addCoins({ copper: newCopper });

        expect(characterStore.$state._currentCharacter.coins.copper).toBe(
          originalCopper + newCopper,
        );
      });

      it("Adds electrum to #character state's #_currentCharacter.coins.electrum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalElectrum = 5;
        characterStore.$state._currentCharacter.coins.electrum = originalElectrum;
        const newElectrum = 10;

        coinsStore.addCoins({ electrum: newElectrum });

        expect(characterStore.$state._currentCharacter.coins.electrum).toBe(
          originalElectrum + newElectrum,
        );
      });

      it("Adds gold to #character state's #_currentCharacter.coins.gold", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalGold = 5;
        characterStore.$state._currentCharacter.coins.gold = originalGold;
        const newGold = 10;

        coinsStore.addCoins({ gold: newGold });

        expect(characterStore.$state._currentCharacter.coins.gold).toBe(originalGold + newGold);
      });

      it("Adds platinum to #character state's #_currentCharacter.coins.platinum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalPlatinum = 5;
        characterStore.$state._currentCharacter.coins.platinum = originalPlatinum;
        const newPlatinum = 10;

        coinsStore.addCoins({ platinum: newPlatinum });

        expect(characterStore.$state._currentCharacter.coins.platinum).toBe(
          originalPlatinum + newPlatinum,
        );
      });

      it("Adds silver to #character state's #_currentCharacter.coins.silver", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalSilver = 5;
        characterStore.$state._currentCharacter.coins.silver = originalSilver;
        const newSilver = 10;

        coinsStore.addCoins({ silver: newSilver });

        expect(characterStore.$state._currentCharacter.coins.silver).toBe(
          originalSilver + newSilver,
        );
      });

      it("Adds multiple coins to #character state's #_currentCharacter.coins", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalCopper = 1;
        const originalElectrum = 2;
        const originalGold = 3;
        const originalPlatinum = 4;
        const originalSilver = 5;
        characterStore.$state._currentCharacter.coins = {
          copper: originalCopper,
          electrum: originalElectrum,
          gold: originalGold,
          platinum: originalPlatinum,
          silver: originalSilver,
        };
        const newCopper = 10;
        const newElectrum = 11;
        const newGold = 12;
        const newPlatinum = 13;
        const newSilver = 14;

        coinsStore.addCoins({
          copper: newCopper,
          electrum: newElectrum,
          gold: newGold,
          platinum: newPlatinum,
          silver: newSilver,
        });

        expect(characterStore.$state._currentCharacter.coins).toEqual({
          copper: originalCopper + newCopper,
          electrum: originalElectrum + newElectrum,
          gold: originalGold + newGold,
          platinum: originalPlatinum + newPlatinum,
          silver: originalSilver + newSilver,
        });
      });
    });

    describe('#convertCoins', () => {
      describe("Converts silver to copper in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(1);
        });

        it('Converts without going over the total silver', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Copper,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
        });
      });

      describe("Converts electrum to copper in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.electrum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(50);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.electrum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(50);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
        });

        it('Converts without going over the total electrum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.electrum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Copper,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(50);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
        });
      });

      describe("Converts gold to copper in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.gold = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.gold = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
        });

        it('Converts without going over the total gold', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.gold = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Copper,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
        });
      });

      describe("Converts platinum to copper in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(1000);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.platinum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Copper,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(1000);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total platinum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Copper,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(1000);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts multiple coins to copper in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 1;
          characterStore.$state._currentCharacter.coins.electrum = 1;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Copper,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(1160);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 2;
          characterStore.$state._currentCharacter.coins.electrum = 1;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Copper,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(170);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total for each coin', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 1;
          characterStore.$state._currentCharacter.coins.electrum = 1;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Copper,
            convertMax: 5,
          });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(1160);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts copper to silver in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.copper = 10;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.copper = 20;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(10);
        });

        it('Converts without going over the total copper', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.copper = 10;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Silver,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.copper = 9;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Silver,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(9);
        });
      });

      describe("Converts electrum to silver in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(5);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(5);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
        });

        it('Converts without going over the total electrum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Silver,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(5);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
        });
      });

      describe("Converts gold to silver in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.gold = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.gold = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
        });

        it('Converts without going over the total gold', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.gold = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Silver,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
        });
      });

      describe("Converts platinum to silver in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.platinum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Silver,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total platinum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Silver,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts multiple coins to silver in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.copper = 10;
          characterStore.$state._currentCharacter.coins.electrum = 1;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Silver,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(116);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.copper = 19;
          characterStore.$state._currentCharacter.coins.electrum = 2;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Silver,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(21);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(9);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total for each coin', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.copper = 10;
          characterStore.$state._currentCharacter.coins.electrum = 1;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Silver,
            convertMax: 5,
          });

          expect(characterStore.$state._currentCharacter.coins.silver).toBe(116);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts copper to electrum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.copper = 50;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.copper = 100;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(50);
        });

        it('Converts without going over the total copper', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.copper = 50;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.copper = 49;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(49);
        });
      });

      describe("Converts silver to electrum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.silver = 5;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.silver = 10;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(5);
        });

        it('Converts without going over the total silver', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.silver = 5;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.silver = 4;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(4);
        });
      });

      describe("Converts gold to electrum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(2);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(2);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
        });

        it('Converts without going over the total gold', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(2);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
        });
      });

      describe("Converts platinum to electrum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(20);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.platinum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(20);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total platinum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(20);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts multiple coins to electrum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.copper = 50;
          characterStore.$state._currentCharacter.coins.silver = 5;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(24);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.copper = 100;
          characterStore.$state._currentCharacter.coins.silver = 9;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(5);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(4);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total for each coin', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.copper = 50;
          characterStore.$state._currentCharacter.coins.silver = 5;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Electrum,
            convertMax: 5,
          });

          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(24);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts copper to gold in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.copper = 100;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.copper = 200;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(100);
        });

        it('Converts without going over the total copper', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.copper = 100;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Gold,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.copper = 99;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Gold,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(99);
        });
      });

      describe("Converts silver to gold in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.silver = 10;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.silver = 20;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(10);
        });

        it('Converts without going over the total silver', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.silver = 10;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Gold,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.silver = 9;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Gold,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(9);
        });
      });

      describe("Converts electrum to gold in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.electrum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.electrum = 4;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(2);
        });

        it('Converts without going over the total electrum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.electrum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Gold,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.electrum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Gold,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
        });
      });

      describe("Converts platinum to gold in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.platinum = 2;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Gold,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total platinum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Gold,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts multiple coins to gold in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.copper = 100;
          characterStore.$state._currentCharacter.coins.silver = 10;
          characterStore.$state._currentCharacter.coins.electrum = 2;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Gold,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(13);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.copper = 100;
          characterStore.$state._currentCharacter.coins.silver = 22;
          characterStore.$state._currentCharacter.coins.electrum = 3;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Gold,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(4);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(2);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
        });

        it('Converts without going over the total platinum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.copper = 100;
          characterStore.$state._currentCharacter.coins.silver = 10;
          characterStore.$state._currentCharacter.coins.electrum = 2;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Gold,
            convertMax: 5,
          });

          expect(characterStore.$state._currentCharacter.coins.gold).toBe(13);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe("Converts copper to platinum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.copper = 1000;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.copper = 2000;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(1000);
        });

        it('Converts without going over the total copper', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.copper = 1000;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.copper = 999;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(999);
        });
      });

      describe("Converts silver to platinum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.silver = 100;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.silver = 200;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(100);
        });

        it('Converts without going over the total silver', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.silver = 100;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.silver = 99;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(99);
        });
      });

      describe("Converts electrum to platinum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.electrum = 20;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.electrum = 40;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(20);
        });

        it('Converts without going over the total electrum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.electrum = 20;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.electrum = 19;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(19);
        });
      });

      describe("Converts gold to platinum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.gold = 10;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.gold = 20;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 1,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(10);
        });

        it('Converts without going over the total gold', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.gold = 10;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.gold = 9;

          coinsStore.convertCoins({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 2,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(9);
        });
      });

      describe("Converts multiple coins to platinum in #character state's #_currentCharacter.coins", () => {
        it('Converts without going over the #convertMax', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.copper = 1000;
          characterStore.$state._currentCharacter.coins.silver = 100;
          characterStore.$state._currentCharacter.coins.electrum = 20;
          characterStore.$state._currentCharacter.coins.gold = 10;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
            ],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(4);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.copper = 1090;
          characterStore.$state._currentCharacter.coins.silver = 222;
          characterStore.$state._currentCharacter.coins.electrum = 20;
          characterStore.$state._currentCharacter.coins.gold = 10;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
            ],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 4,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(4);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(90);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(22);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(10);
        });

        it('Converts without going over the total for each coin', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.platinum = 0;
          characterStore.$state._currentCharacter.coins.copper = 1000;
          characterStore.$state._currentCharacter.coins.silver = 100;
          characterStore.$state._currentCharacter.coins.electrum = 20;
          characterStore.$state._currentCharacter.coins.gold = 10;

          coinsStore.convertCoins({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
            ],
            convertTo: CoinNameOptions.Platinum,
            convertMax: 5,
          });

          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(4);
          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
        });
      });
    });

    describe('#removeCoins', () => {
      it("Removes copper to #character state's #_currentCharacter.coins.copper", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalCopper = 10;
        characterStore.$state._currentCharacter.coins.copper = originalCopper;
        const newCopper = 5;

        coinsStore.removeCoins({ copper: newCopper });

        expect(characterStore.$state._currentCharacter.coins.copper).toBe(
          originalCopper - newCopper,
        );
      });

      it("Removes electrum to #character state's #_currentCharacter.coins.electrum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalElectrum = 10;
        characterStore.$state._currentCharacter.coins.electrum = originalElectrum;
        const newElectrum = 5;

        coinsStore.removeCoins({ electrum: newElectrum });

        expect(characterStore.$state._currentCharacter.coins.electrum).toBe(
          originalElectrum - newElectrum,
        );
      });

      it("Removes gold to #character state's #_currentCharacter.coins.gold", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalGold = 10;
        characterStore.$state._currentCharacter.coins.gold = originalGold;
        const newGold = 5;

        coinsStore.removeCoins({ gold: newGold });

        expect(characterStore.$state._currentCharacter.coins.gold).toBe(originalGold - newGold);
      });

      it("Removes platinum to #character state's #_currentCharacter.coins.platinum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalPlatinum = 10;
        characterStore.$state._currentCharacter.coins.platinum = originalPlatinum;
        const newPlatinum = 5;

        coinsStore.removeCoins({ platinum: newPlatinum });

        expect(characterStore.$state._currentCharacter.coins.platinum).toBe(
          originalPlatinum - newPlatinum,
        );
      });

      it("Removes silver to #character state's #_currentCharacter.coins.silver", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalSilver = 10;
        characterStore.$state._currentCharacter.coins.silver = originalSilver;
        const newSilver = 5;

        coinsStore.removeCoins({ silver: newSilver });

        expect(characterStore.$state._currentCharacter.coins.silver).toBe(
          originalSilver - newSilver,
        );
      });

      it("Removes multiple coins to #character state's #_currentCharacter.coins", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        const originalCopper = 10;
        const originalElectrum = 11;
        const originalGold = 12;
        const originalPlatinum = 13;
        const originalSilver = 14;
        characterStore.$state._currentCharacter.coins = {
          copper: originalCopper,
          electrum: originalElectrum,
          gold: originalGold,
          platinum: originalPlatinum,
          silver: originalSilver,
        };
        const newCopper = 1;
        const newElectrum = 2;
        const newGold = 3;
        const newPlatinum = 4;
        const newSilver = 5;

        coinsStore.removeCoins({
          copper: newCopper,
          electrum: newElectrum,
          gold: newGold,
          platinum: newPlatinum,
          silver: newSilver,
        });

        expect(characterStore.$state._currentCharacter.coins).toEqual({
          copper: originalCopper - newCopper,
          electrum: originalElectrum - newElectrum,
          gold: originalGold - newGold,
          platinum: originalPlatinum - newPlatinum,
          silver: originalSilver - newSilver,
        });
      });
    });

    describe('#setCopper', () => {
      it("Sets #character state's #_currentCharacter.coins.copper", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.copper = 0;
        const newCopper = 10;

        coinsStore.setCopper(newCopper);

        expect(characterStore.$state._currentCharacter.coins.copper).toBe(newCopper);
      });

      it("Sets #character state's #_currentCharacter.coins.copper to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.copper = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        coinsStore.setCopper('0--0');

        expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
      });
    });

    describe('#setElectrum', () => {
      it("Sets #character state's #_currentCharacter.coins.electrum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.electrum = 0;
        const newElectrum = 10;

        coinsStore.setElectrum(newElectrum);

        expect(characterStore.$state._currentCharacter.coins.electrum).toBe(newElectrum);
      });

      it("Sets #character state's #_currentCharacter.coins.electrum to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.electrum = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        coinsStore.setElectrum('0--0');

        expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
      });
    });

    describe('#setGold', () => {
      it("Sets #character state's #_currentCharacter.coins.gold", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.gold = 0;
        const newGold = 10;

        coinsStore.setGold(newGold);

        expect(characterStore.$state._currentCharacter.coins.gold).toBe(newGold);
      });

      it("Sets #character state's #_currentCharacter.coins.gold to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.gold = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        coinsStore.setGold('0--0');

        expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
      });
    });

    describe('#setMaxConversion', () => {
      const min = 1;
      const max = 1000000;
      const generateRandomInt = (): number => Math.floor(Math.random() * (max - min + 1) + min);

      it('Sets #maxConversion of silver to copper', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.silver = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Copper,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 10);
        }

        characterStore.$state._currentCharacter.coins.silver = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Silver],
          convertTo: CoinNameOptions.Copper,
        });
        expect(coinsStore.maxConversion).toBe(10);
      });

      it('Sets #maxConversion of electrum to copper', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.electrum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Copper,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 50);
        }

        characterStore.$state._currentCharacter.coins.electrum = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Electrum],
          convertTo: CoinNameOptions.Copper,
        });
        expect(coinsStore.maxConversion).toBe(50);
      });

      it('Sets #maxConversion of gold to copper', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.gold = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Copper,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 100);
        }

        characterStore.$state._currentCharacter.coins.gold = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Gold],
          convertTo: CoinNameOptions.Copper,
        });
        expect(coinsStore.maxConversion).toBe(100);
      });

      it('Sets #maxConversion of platinum to copper', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.platinum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Copper,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 1000);
        }

        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Platinum],
          convertTo: CoinNameOptions.Copper,
        });
        expect(coinsStore.maxConversion).toBe(1000);
      });

      it('Sets #maxConversion of multiple coins to copper', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.silver = randInt1;
          characterStore.$state._currentCharacter.coins.electrum = randInt2;
          characterStore.$state._currentCharacter.coins.gold = randInt3;
          characterStore.$state._currentCharacter.coins.platinum = randInt4;

          coinsStore.setMaxConversion({
            coins: [
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Copper,
          });

          expect(coinsStore.maxConversion).toBe(
            randInt1 * 10 + randInt2 * 50 + randInt3 * 100 + randInt4 * 1000,
          );
        }

        characterStore.$state._currentCharacter.coins.silver = 1;
        characterStore.$state._currentCharacter.coins.electrum = 1;
        characterStore.$state._currentCharacter.coins.gold = 1;
        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [
            CoinNameOptions.Silver,
            CoinNameOptions.Electrum,
            CoinNameOptions.Gold,
            CoinNameOptions.Platinum,
          ],
          convertTo: CoinNameOptions.Copper,
        });
        expect(coinsStore.maxConversion).toBe(1160);
      });

      it('Sets #maxConversion of copper to silver', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Silver,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 10));
        }

        characterStore.$state._currentCharacter.coins.copper = 10;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Copper],
          convertTo: CoinNameOptions.Silver,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of electrum to silver', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.electrum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Silver,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 5);
        }

        characterStore.$state._currentCharacter.coins.electrum = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Electrum],
          convertTo: CoinNameOptions.Silver,
        });
        expect(coinsStore.maxConversion).toBe(5);
      });

      it('Sets #maxConversion of gold to silver', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.gold = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Silver,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 10);
        }

        characterStore.$state._currentCharacter.coins.gold = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Gold],
          convertTo: CoinNameOptions.Silver,
        });
        expect(coinsStore.maxConversion).toBe(10);
      });

      it('Sets #maxConversion of platinum to silver', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.platinum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Silver,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 100);
        }

        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Platinum],
          convertTo: CoinNameOptions.Silver,
        });
        expect(coinsStore.maxConversion).toBe(100);
      });

      it('Sets #maxConversion of multiple coins to silver', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.electrum = randInt2;
          characterStore.$state._currentCharacter.coins.gold = randInt3;
          characterStore.$state._currentCharacter.coins.platinum = randInt4;

          coinsStore.setMaxConversion({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Silver,
          });

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 10) + randInt2 * 5 + randInt3 * 10 + randInt4 * 100,
          );
        }

        characterStore.$state._currentCharacter.coins.copper = 10;
        characterStore.$state._currentCharacter.coins.electrum = 1;
        characterStore.$state._currentCharacter.coins.gold = 1;
        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [
            CoinNameOptions.Copper,
            CoinNameOptions.Electrum,
            CoinNameOptions.Gold,
            CoinNameOptions.Platinum,
          ],
          convertTo: CoinNameOptions.Silver,
        });
        expect(coinsStore.maxConversion).toBe(116);
      });

      it('Sets #maxConversion of copper to electrum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Electrum,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 50));
        }

        characterStore.$state._currentCharacter.coins.copper = 50;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Copper],
          convertTo: CoinNameOptions.Electrum,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of silver to electrum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.silver = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Electrum,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 5));
        }

        characterStore.$state._currentCharacter.coins.silver = 5;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Silver],
          convertTo: CoinNameOptions.Electrum,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of gold to electrum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.gold = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Electrum,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 2);
        }

        characterStore.$state._currentCharacter.coins.gold = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Gold],
          convertTo: CoinNameOptions.Electrum,
        });
        expect(coinsStore.maxConversion).toBe(2);
      });

      it('Sets #maxConversion of platinum to electrum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.platinum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Electrum,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 20);
        }

        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Platinum],
          convertTo: CoinNameOptions.Electrum,
        });
        expect(coinsStore.maxConversion).toBe(20);
      });

      it('Sets #maxConversion of multiple coins to electrum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.gold = randInt3;
          characterStore.$state._currentCharacter.coins.platinum = randInt4;

          coinsStore.setMaxConversion({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Gold,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Electrum,
          });

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 50) + Math.floor(randInt2 / 5) + randInt3 * 2 + randInt4 * 20,
          );
        }

        characterStore.$state._currentCharacter.coins.copper = 50;
        characterStore.$state._currentCharacter.coins.silver = 5;
        characterStore.$state._currentCharacter.coins.gold = 1;
        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [
            CoinNameOptions.Copper,
            CoinNameOptions.Silver,
            CoinNameOptions.Gold,
            CoinNameOptions.Platinum,
          ],
          convertTo: CoinNameOptions.Electrum,
        });
        expect(coinsStore.maxConversion).toBe(24);
      });

      it('Sets #maxConversion of copper to gold', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Gold,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 100));
        }

        characterStore.$state._currentCharacter.coins.copper = 100;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Copper],
          convertTo: CoinNameOptions.Gold,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of silver to gold', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.silver = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Gold,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 10));
        }

        characterStore.$state._currentCharacter.coins.silver = 10;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Silver],
          convertTo: CoinNameOptions.Gold,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of electrum to gold', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.electrum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Gold,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 2));
        }

        characterStore.$state._currentCharacter.coins.electrum = 2;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Electrum],
          convertTo: CoinNameOptions.Gold,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of platinum to gold', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.platinum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Platinum],
            convertTo: CoinNameOptions.Gold,
          });

          expect(coinsStore.maxConversion).toBe(randInt1 * 10);
        }

        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Platinum],
          convertTo: CoinNameOptions.Gold,
        });
        expect(coinsStore.maxConversion).toBe(10);
      });

      it('Sets #maxConversion of multiple coins to gold', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.electrum = randInt3;
          characterStore.$state._currentCharacter.coins.platinum = randInt4;

          coinsStore.setMaxConversion({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Platinum,
            ],
            convertTo: CoinNameOptions.Gold,
          });

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 100) +
              Math.floor(randInt2 / 10) +
              Math.floor(randInt3 / 2) +
              randInt4 * 10,
          );
        }

        characterStore.$state._currentCharacter.coins.copper = 100;
        characterStore.$state._currentCharacter.coins.silver = 10;
        characterStore.$state._currentCharacter.coins.electrum = 2;
        characterStore.$state._currentCharacter.coins.platinum = 1;
        coinsStore.setMaxConversion({
          coins: [
            CoinNameOptions.Copper,
            CoinNameOptions.Silver,
            CoinNameOptions.Electrum,
            CoinNameOptions.Platinum,
          ],
          convertTo: CoinNameOptions.Gold,
        });
        expect(coinsStore.maxConversion).toBe(13);
      });

      it('Sets #maxConversion of copper to platinum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Copper],
            convertTo: CoinNameOptions.Platinum,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 1000));
        }

        characterStore.$state._currentCharacter.coins.copper = 1000;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Copper],
          convertTo: CoinNameOptions.Platinum,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of silver to platinum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.silver = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Silver],
            convertTo: CoinNameOptions.Platinum,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 100));
        }

        characterStore.$state._currentCharacter.coins.silver = 100;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Silver],
          convertTo: CoinNameOptions.Platinum,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of electrum to platinum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.electrum = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Electrum],
            convertTo: CoinNameOptions.Platinum,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 20));
        }

        characterStore.$state._currentCharacter.coins.electrum = 20;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Electrum],
          convertTo: CoinNameOptions.Platinum,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of gold to platinum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.gold = randInt1;

          coinsStore.setMaxConversion({
            coins: [CoinNameOptions.Gold],
            convertTo: CoinNameOptions.Platinum,
          });

          expect(coinsStore.maxConversion).toBe(Math.floor(randInt1 / 10));
        }

        characterStore.$state._currentCharacter.coins.gold = 10;
        coinsStore.setMaxConversion({
          coins: [CoinNameOptions.Gold],
          convertTo: CoinNameOptions.Platinum,
        });
        expect(coinsStore.maxConversion).toBe(1);
      });

      it('Sets #maxConversion of multiple coins to platinum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          coinsStore._maxConversion = 0;
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.electrum = randInt3;
          characterStore.$state._currentCharacter.coins.gold = randInt4;

          coinsStore.setMaxConversion({
            coins: [
              CoinNameOptions.Copper,
              CoinNameOptions.Silver,
              CoinNameOptions.Electrum,
              CoinNameOptions.Gold,
            ],
            convertTo: CoinNameOptions.Platinum,
          });

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 1000) +
              Math.floor(randInt2 / 100) +
              Math.floor(randInt3 / 20) +
              Math.floor(randInt4 / 10),
          );
        }

        characterStore.$state._currentCharacter.coins.copper = 1000;
        characterStore.$state._currentCharacter.coins.silver = 100;
        characterStore.$state._currentCharacter.coins.electrum = 20;
        characterStore.$state._currentCharacter.coins.gold = 10;
        coinsStore.setMaxConversion({
          coins: [
            CoinNameOptions.Copper,
            CoinNameOptions.Silver,
            CoinNameOptions.Electrum,
            CoinNameOptions.Gold,
          ],
          convertTo: CoinNameOptions.Platinum,
        });
        expect(coinsStore.maxConversion).toBe(4);
      });
    });

    describe('#setPlatinum', () => {
      it("Sets #character state's #_currentCharacter.coins.platinum", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.platinum = 0;
        const newPlatinum = 10;

        coinsStore.setPlatinum(newPlatinum);

        expect(characterStore.$state._currentCharacter.coins.platinum).toBe(newPlatinum);
      });

      it("Sets #character state's #_currentCharacter.coins.platinum to 0 if value is NaN", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.platinum = 10;

        // @ts-expect-error Passing in a string to make sure the test passes
        coinsStore.setPlatinum('0--0');

        expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
      });
    });

    describe('#setSilver', () => {
      it("Sets #character state's #_currentCharacter.coins.silver", () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();
        characterStore.$state._currentCharacter.coins.silver = 0;
        const newSilver = 10;

        coinsStore.setSilver(newSilver);

        expect(characterStore.$state._currentCharacter.coins.silver).toBe(newSilver);
      });
    });

    it("Sets #character state's #_currentCharacter.coins.silver to 0 if value is NaN", () => {
      const characterStore = useCharacterStore();
      const coinsStore = useCoinsStore();
      characterStore.$state._currentCharacter.coins.silver = 10;

      // @ts-expect-error Passing in a string to make sure the test passes
      coinsStore.setSilver('0--0');

      expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
    });
  });
});
