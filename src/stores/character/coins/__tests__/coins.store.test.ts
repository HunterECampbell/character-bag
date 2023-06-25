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
      describe('Converts to copper', () => {
        it('Adds #convertAmount + remaining amount to #_currentCharacter.coins.copper', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 100;
          characterStore.$state._currentCharacter.coins.electrum = 100;
          characterStore.$state._currentCharacter.coins.gold = 100;
          characterStore.$state._currentCharacter.coins.platinum = 100;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Copper, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(99);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Copper, convertAmount: 11 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(30);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(97);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Copper, convertAmount: 1500 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(1550);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(89);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);
        });

        it("Doesn't exceed the #_maxConversion", () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 1;
          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.platinum = 0;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Copper, convertAmount: 100 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe('Converts to silver', () => {
        it('Adds #convertAmount + remaining amount to #_currentCharacter.coins.silver', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 100;
          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 100;
          characterStore.$state._currentCharacter.coins.gold = 100;
          characterStore.$state._currentCharacter.coins.platinum = 100;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Silver, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Silver, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(20);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(98);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Silver, convertAmount: 1002 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(1030);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(48);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);
        });

        it("Doesn't exceed the #_maxConversion", () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 1;
          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.platinum = 0;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Silver, convertAmount: 100 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(5);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe('Converts to electrum', () => {
        it('Adds #convertAmount + remaining amount to #_currentCharacter.coins.electrum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 100;
          characterStore.$state._currentCharacter.coins.silver = 100;
          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 100;
          characterStore.$state._currentCharacter.coins.platinum = 100;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Electrum, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(60);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Electrum, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(20);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Electrum, convertAmount: 102 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(122);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(50);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);
        });

        it("Doesn't exceed the #_maxConversion", () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 1;
          characterStore.$state._currentCharacter.coins.platinum = 0;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Electrum, convertAmount: 100 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(2);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe('Converts to gold', () => {
        it('Adds #convertAmount + remaining amount to #_currentCharacter.coins.gold', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 100;
          characterStore.$state._currentCharacter.coins.silver = 100;
          characterStore.$state._currentCharacter.coins.electrum = 100;
          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.platinum = 100;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Gold, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(100);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Gold, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(82);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(20);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(100);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Gold, convertAmount: 102 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(131);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(93);
        });

        it("Doesn't exceed the #_maxConversion", () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 0;
          characterStore.$state._currentCharacter.coins.platinum = 1;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Gold, convertAmount: 100 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(10);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(0);
        });
      });

      describe('Converts to platinum', () => {
        it('Adds #convertAmount + remaining amount to #_currentCharacter.coins.platinum', () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 1000;
          characterStore.$state._currentCharacter.coins.silver = 100;
          characterStore.$state._currentCharacter.coins.electrum = 100;
          characterStore.$state._currentCharacter.coins.gold = 100;
          characterStore.$state._currentCharacter.coins.platinum = 0;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Platinum, convertAmount: 10 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(70);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(10);

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Platinum, convertAmount: 5 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(20);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(15);
        });

        it("Doesn't exceed the #_maxConversion", () => {
          const characterStore = useCharacterStore();
          const coinsStore = useCoinsStore();

          characterStore.$state._currentCharacter.coins.copper = 0;
          characterStore.$state._currentCharacter.coins.silver = 0;
          characterStore.$state._currentCharacter.coins.electrum = 0;
          characterStore.$state._currentCharacter.coins.gold = 10;
          characterStore.$state._currentCharacter.coins.platinum = 0;

          coinsStore.convertCoins({ convertTo: CoinNameOptions.Platinum, convertAmount: 100 });

          expect(characterStore.$state._currentCharacter.coins.copper).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.silver).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.electrum).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.gold).toBe(0);
          expect(characterStore.$state._currentCharacter.coins.platinum).toBe(1);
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
      const max = 100;
      const generateRandomInt = (): number => Math.floor(Math.random() * (max - min + 1) + min);

      it('Sets #maxConversion to 0 if no coin is provided', () => {
        const coinsStore = useCoinsStore();
        coinsStore._maxConversion = 10;

        coinsStore.setMaxConversion();

        expect(coinsStore.maxConversion).toBe(0);
      });

      it('Sets #maxConversion to what all coins would equal if they were all copper', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          const randInt5 = generateRandomInt();

          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.electrum = randInt3;
          characterStore.$state._currentCharacter.coins.gold = randInt4;
          characterStore.$state._currentCharacter.coins.platinum = randInt5;

          coinsStore.setMaxConversion(CoinNameOptions.Copper);

          expect(coinsStore.maxConversion).toBe(
            randInt2 * 10 + randInt3 * 50 + randInt4 * 100 + randInt5 * 1000,
          );
        }
      });

      it('Sets #maxConversion to what all coins would equal if they were all silver', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          const randInt5 = generateRandomInt();

          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.electrum = randInt3;
          characterStore.$state._currentCharacter.coins.gold = randInt4;
          characterStore.$state._currentCharacter.coins.platinum = randInt5;

          coinsStore.setMaxConversion(CoinNameOptions.Silver);

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 10) + randInt3 * 5 + randInt4 * 10 + randInt5 * 100,
          );
        }
      });

      it('Sets #maxConversion to what all coins would equal if they were all electrum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          const randInt5 = generateRandomInt();

          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.electrum = randInt3;
          characterStore.$state._currentCharacter.coins.gold = randInt4;
          characterStore.$state._currentCharacter.coins.platinum = randInt5;

          coinsStore.setMaxConversion(CoinNameOptions.Electrum);

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 50) + Math.floor(randInt2 / 5) + randInt4 * 2 + randInt5 * 20,
          );
        }
      });

      it('Sets #maxConversion to what all coins would equal if they were all gold', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          const randInt5 = generateRandomInt();

          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.electrum = randInt3;
          characterStore.$state._currentCharacter.coins.gold = randInt4;
          characterStore.$state._currentCharacter.coins.platinum = randInt5;

          coinsStore.setMaxConversion(CoinNameOptions.Gold);

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 100) +
              Math.floor(randInt2 / 10) +
              Math.floor(randInt3 / 2) +
              randInt5 * 10,
          );
        }
      });

      it('Sets #maxConversion to what all coins would equal if they were all platinum', () => {
        const characterStore = useCharacterStore();
        const coinsStore = useCoinsStore();

        for (let i = 0; i < 100; i++) {
          const randInt1 = generateRandomInt();
          const randInt2 = generateRandomInt();
          const randInt3 = generateRandomInt();
          const randInt4 = generateRandomInt();
          const randInt5 = generateRandomInt();

          characterStore.$state._currentCharacter.coins.copper = randInt1;
          characterStore.$state._currentCharacter.coins.silver = randInt2;
          characterStore.$state._currentCharacter.coins.electrum = randInt3;
          characterStore.$state._currentCharacter.coins.gold = randInt4;
          characterStore.$state._currentCharacter.coins.platinum = randInt5;

          coinsStore.setMaxConversion(CoinNameOptions.Platinum);

          expect(coinsStore.maxConversion).toBe(
            Math.floor(randInt1 / 1000) +
              Math.floor(randInt2 / 100) +
              Math.floor(randInt3 / 20) +
              Math.floor(randInt4 / 10),
          );
        }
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
