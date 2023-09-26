<script lang="ts" setup>
import { useGeneralStore } from '@/stores/general/general.store';
import { useSpellsStore } from '@/stores/character/spells/spells.store';
import { AlertTypeOptions, type Spell } from '@/types';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import MyCarousel from '@/components/my-components/MyCarousel.vue';
import SpellLevelDisplay from '@/components/character-sheet/spells/SpellLevelDisplay.vue';
import SpellModalDisplay from './SpellModalDisplay.vue';
import { emptySpell } from '@/utils';

const generalStore = useGeneralStore();
const spellsStore = useSpellsStore();
const { t } = useI18n();

const emit = defineEmits([
  'close-spell-selection-modal',
  'officially-close-spell-selection-modal',
  'open-spell-selection-modal',
]);
interface Props {
  allSpells?: boolean;
  disableLearnedSpells?: boolean;
  useModalEmits?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  allSpells: false,
  disableLearnedSpells: false,
  useModalEmits: false,
});

const refreshCarousel = ref(0);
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
  emitOpenSpellSelectionModal();
};
const emitCloseSpellSelectionModal = (): void => {
  if (props.useModalEmits) emit('close-spell-selection-modal');
};
const emitOfficiallyCloseSpellSelectionModal = (): void => {
  if (props.useModalEmits) emit('officially-close-spell-selection-modal');
};
const emitOpenSpellSelectionModal = (): void => {
  if (props.useModalEmits) emit('open-spell-selection-modal');
};
const openSpell = (spell: Spell): void => {
  spellToOpen.value = spell;
  emitCloseSpellSelectionModal();
  showSpellModal.value = true;
};
const saveSpellbook = async (): Promise<void> => {
  try {
    generalStore.setLoading({
      value: true,
      message: t('character_sheet.spells.spell_modal.loading.saving_spell'),
    });
    await spellsStore.saveSpellbook();
    await spellsStore.getSpellbook();
    refreshCarousel.value++;
    generalStore.setLoading({
      value: false,
    });

    closeSpellModal();
    emitOfficiallyCloseSpellSelectionModal();
  } catch (err) {
    console.error('Could not create spell', err);
    generalStore.setLoading({ value: false });
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('character_sheet.spells.spell_modal.alerts.create_error'),
    });
  }
};

defineExpose({ openSpell });
</script>

<template>
  <MyCarousel :key="refreshCarousel" :tab-labels="tabLabels">
    <template #slot-C>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.cantrips')"
        :spell-level="0"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-1>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_1')"
        :spell-level="1"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-2>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_2')"
        :spell-level="2"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-3>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_3')"
        :spell-level="3"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-4>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_4')"
        :spell-level="4"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-5>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_5')"
        :spell-level="5"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-6>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_6')"
        :spell-level="6"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-7>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_7')"
        :spell-level="7"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-8>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_8')"
        :spell-level="8"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
    <template #slot-9>
      <SpellLevelDisplay
        :header="$t('character_sheet.spells.spell_carousel.level_9')"
        :spell-level="9"
        :all-spells="props.allSpells"
        :disable-learned-spells="props.disableLearnedSpells"
        @open-spell="openSpell"
      />
    </template>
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
