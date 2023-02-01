import { createTestingPinia } from '@pinia/testing';

import { useCharacterStore } from '@/stores/character/character.store';
import { useEquipmentStore } from '../equipment.store';

describe('stores/character/equipment.store', () => {
  beforeEach(() => {
    createTestingPinia({ stubActions: false });
  });

  describe('#getters', () => {
    describe('#equipment', () => {
      it("Returns #character state's #_currentCharacter.equipment", () => {
        const characterStore = useCharacterStore();
        const equipmentStore = useEquipmentStore();
        characterStore.$state._currentCharacter.equipment = 'Test Equipment';
        expect(equipmentStore.equipment).toBe(characterStore.$state._currentCharacter.equipment);
      });
    });
  });

  describe('#actions', () => {
    describe('#setEquipment', () => {
      it("Sets #character state's #_currentCharacter.equipment", () => {
        const characterStore = useCharacterStore();
        const equipmentStore = useEquipmentStore();
        characterStore.$state._currentCharacter.equipment = '';
        const newEquipment = 'Test Equipment';

        equipmentStore.setEquipment(newEquipment);

        expect(characterStore.$state._currentCharacter.equipment).toBe(newEquipment);
      });
    });
  });
});
