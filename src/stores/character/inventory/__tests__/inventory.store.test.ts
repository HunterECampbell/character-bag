import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useInventoryStore } from '../inventory.store';

describe('stores/character/inventory.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#inventory', () => {
      it("Returns #character state's #_currentCharacter.inventory", () => {
        const characterStore = useCharacterStore();
        const inventoryStore = useInventoryStore();
        characterStore.$state._currentCharacter.proficiencies = 'Test Inventory';
        expect(inventoryStore.inventory).toBe(characterStore.$state._currentCharacter.inventory);
      });
    });
  });

  describe('#actions', () => {
    describe('#setInventory', () => {
      it("Sets #character state's #_currentCharacter.inventory", () => {
        const characterStore = useCharacterStore();
        const inventoryStore = useInventoryStore();
        characterStore.$state._currentCharacter.inventory = '';
        const newInventory = 'Test Inventory';

        inventoryStore.setInventory(newInventory);

        expect(characterStore.$state._currentCharacter.inventory).toBe(newInventory);
      });
    });
  });
});
