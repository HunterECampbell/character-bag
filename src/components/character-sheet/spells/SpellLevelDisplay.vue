<script lang="ts" setup>
import { useSpellsStore } from '@/stores/character/spells/spells.store';
import type { Spell, SpellLevel } from '@/types';
import { computed } from 'vue';

import SpellDisplay from '@/components/character-sheet/spells/SpellDisplay.vue';

const spellsStore = useSpellsStore();

const emit = defineEmits(['open-spell']);
interface Props {
  header: string;
  spellLevel: SpellLevel;
  allSpells?: boolean;
  disableLearnedSpells?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  header: '',
  spellLevel: 0,
  allSpells: false,
  disableLearnedSpells: false,
});

const allSpellOptions: Record<number, Spell[]> = {
  0: spellsStore.allCantrips,
  1: spellsStore.allLevel1Spells,
  2: spellsStore.allLevel2Spells,
  3: spellsStore.allLevel3Spells,
  4: spellsStore.allLevel4Spells,
  5: spellsStore.allLevel5Spells,
  6: spellsStore.allLevel6Spells,
  7: spellsStore.allLevel7Spells,
  8: spellsStore.allLevel8Spells,
  9: spellsStore.allLevel9Spells,
};
const currentSpellOptions: Record<number, Spell[]> = {
  0: spellsStore.currentCantrips,
  1: spellsStore.currentLevel1Spells,
  2: spellsStore.currentLevel2Spells,
  3: spellsStore.currentLevel3Spells,
  4: spellsStore.currentLevel4Spells,
  5: spellsStore.currentLevel5Spells,
  6: spellsStore.currentLevel6Spells,
  7: spellsStore.currentLevel7Spells,
  8: spellsStore.currentLevel8Spells,
  9: spellsStore.currentLevel9Spells,
};

const allSpells = computed(() => allSpellOptions[props.spellLevel]);
const currentSpells = computed(() => currentSpellOptions[props.spellLevel]);
const theSpells = computed(() => (props.allSpells ? allSpells.value : currentSpells.value));

const emitOpenSpell = (spell: Spell): void => {
  emit('open-spell', spell);
};
</script>

<template>
  <div class="spell-level-display flex flex-column">
    <h1 class="header spell-level-header mt-4 mb-2">{{ props.header }}</h1>

    <div class="spell-slots-area"></div>

    <div class="spell-level-body overflow flex flex-wrap flex-grow-1 flex-center-row">
      <SpellDisplay
        v-for="spell in theSpells"
        :key="spell.spellUUID"
        class="spell-item ma-4"
        :spell="spell"
        :disable-if-learned="props.disableLearnedSpells"
        @click="emitOpenSpell(spell)"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.spell-level-display {
  height: 100%;
  width: 100%;
}
</style>
