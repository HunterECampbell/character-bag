import type { Spell } from '@/types';

export const emptySpell: Spell = {
  characterUUIDs: [],
  spellUUID: '',
  spellName: '',
  spellLevel: 0,
  castingTime: '',
  rangeArea: '',
  components: [''],
  duration: '',
  school: '',
  description: '',
  atHigherLevels: '',
  damageDie: '',
  damageType: '',
  healing: '',
  savingThrow: '',
};
