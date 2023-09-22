<script lang="ts" setup>
import { useGeneralStore } from '@/stores/general/general.store';
import { useSpellsStore } from '@/stores/character/spells/spells.store';
import { AlertTypeOptions, type Spell } from '@/types';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import MyCarousel from '@/components/my-components/MyCarousel.vue';
import SpellDisplay from './SpellDisplay.vue';
import SpellModalDisplay from './SpellModalDisplay.vue';
import { emptySpell } from '@/utils';

const generalStore = useGeneralStore();
const spellsStore = useSpellsStore();
const { t } = useI18n();

const showSpellModal = ref(false);
const spellToOpen = ref<Spell>(emptySpell);
const tabLabels = [
  t('character_sheet.spells.spell_carousel.cantrips')[0],
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
];

const closeSpellModal = (): void => {
  showSpellModal.value = false;
  spellToOpen.value = emptySpell;
};
const openSpell = (spell: Spell): void => {
  spellToOpen.value = spell;
  showSpellModal.value = true;
};
const saveSpellbook = async (): Promise<void> => {
  try {
    generalStore.setLoading({ value: true });
    await spellsStore.saveSpellbook();
    generalStore.setLoading({ value: false });

    closeSpellModal();
  } catch (err) {
    console.error('Could not create spell', err);
    generalStore.setLoading({ value: false });
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('character_sheet.spells.spell_modal.alerts.create_error'),
    });
  }
};

const testSpell: Spell = {
  characterUUIDs: ['1'],
  spellUUID: '733cb5df-76a2-4e38-bfca-1e3f0a81e38d',
  spellName: 'Chill Touch',
  spellLevel: 0,
  castingTime: '1 action',
  rangeArea: '120 feet',
  components: ['V', 'S'],
  duration: '1 round',
  school: 'Necromancy',
  savingThrow: 'Constitution',
  damageDie: '1d8',
  damageType: 'necrotic',
  description:
    "You create a ghostly, skeletal hand in the space of a creature within range. Make a ranged spell attack against the creature to assail it with the chill of the grave. On a hit, the target takes 1d8 necrotic damage, and it can't regain hit points until the start of your next turn.",
  atHigherLevels:
    "This spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
};
</script>

<template>
  <MyCarousel :tab-labels="tabLabels">
    <template #slot-C><SpellDisplay :spell="testSpell" @click="openSpell(testSpell)" /></template>
    <template #slot-1>slot 1</template>
    <template #slot-2>slot 2</template>
    <template #slot-3>slot 3</template>
    <template #slot-4>slot 4</template>
    <template #slot-5>slot 5</template>
    <template #slot-6>slot 6</template>
    <template #slot-7>slot 7</template>
    <template #slot-8>slot 8</template>
    <template #slot-9>slot 9</template>
  </MyCarousel>

  <SpellModalDisplay
    :key="showSpellModal.toString()"
    class="modal"
    :show-modal="showSpellModal"
    :spell="spellToOpen"
    @close="closeSpellModal"
    @save="saveSpellbook"
  />
</template>

<style lang="scss" scoped>
.modal {
  position: absolute;
  top: 0;
  left: 0;
}
</style>
