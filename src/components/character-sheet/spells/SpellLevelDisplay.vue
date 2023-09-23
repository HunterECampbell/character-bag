<script lang="ts" setup>
import { useCharacterStore } from '@/stores/character/character.store';
import { useSpellsStore } from '@/stores/character/spells/spells.store';
import type { Spell, SpellLevel, SpellSlotsTotal, SpellSlotsUsed } from '@/types';
import { constrainedNumberInput } from '@/utils';
import { computed, ref } from 'vue';

import MyInput from '@/components/my-components/MyInput.vue';
import SpellDisplay from '@/components/character-sheet/spells/SpellDisplay.vue';

const characterStore = useCharacterStore();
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
const spellSlotsTotalMin = 0;
const spellSlotsTotalMax = 20;
const spellSlotsTotalUpdated = ref(0);

const allSpells = computed(() => allSpellOptions[props.spellLevel]);
const currentSpells = computed(() => currentSpellOptions[props.spellLevel]);
const spellSlotsTotal = computed({
  get(): string {
    return spellsStore.spellSlotsTotal[props.spellLevel as keyof SpellSlotsTotal].toString();
  },
  set(value: string): void {
    const numValue: number = parseInt(value);
    const payloadValue = isNaN(numValue)
      ? 0
      : constrainedNumberInput({
          value: numValue,
          min: spellSlotsTotalMin,
          max: spellSlotsTotalMax,
        });
    const currentSpellSlotTotals: SpellSlotsTotal = spellsStore.spellSlotsTotal;
    currentSpellSlotTotals[props.spellLevel as keyof SpellSlotsTotal] = payloadValue;

    while (
      spellsStore.spellSlotsUsed[props.spellLevel as keyof SpellSlotsUsed].length <
      currentSpellSlotTotals[props.spellLevel as keyof SpellSlotsTotal]
    ) {
      spellsStore.spellSlotsUsed[props.spellLevel as keyof SpellSlotsUsed].push(0);
    }
    while (
      spellsStore.spellSlotsUsed[props.spellLevel as keyof SpellSlotsUsed].length >
      currentSpellSlotTotals[props.spellLevel as keyof SpellSlotsTotal]
    ) {
      spellsStore.spellSlotsUsed[props.spellLevel as keyof SpellSlotsUsed].pop();
    }

    spellsStore.setSpellSlotsTotal(currentSpellSlotTotals);
  },
});
const spellSlotsUsed = computed(
  () => spellsStore.spellSlotsUsed[props.spellLevel as keyof SpellSlotsUsed],
);
const theSpells = computed(() => (props.allSpells ? allSpells.value : currentSpells.value));
const usedSlots = computed(
  () => spellSlotsUsed.value.filter((value: number) => value === 1).length,
);

const emitOpenSpell = (spell: Spell): void => {
  emit('open-spell', spell);
};
const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const setSpellSlotsUsed = (index: number) => {
  spellsStore.spellSlotsUsed[props.spellLevel as keyof SpellSlotsUsed][index] =
    spellsStore.spellSlotsUsed[props.spellLevel as keyof SpellSlotsUsed][index] === 0 ? 1 : 0;
};
</script>

<template>
  <div class="spell-level-display flex flex-column">
    <h1 class="header spell-level-header mt-4 mb-2">{{ props.header }}</h1>

    <div class="spell-level-body overflow flex flex-column align-center">
      <div
        v-if="props.spellLevel > 0"
        class="spell-slots-area pa-4 mx-auto mb-4 rounded flex flex-center-row"
      >
        <MyInput
          :key="spellSlotsTotalUpdated"
          v-model="spellSlotsTotal"
          :class="{ 'mr-4': spellSlotsUsed.length }"
          class="spell-slots-total"
          type="number"
          :min="spellSlotsTotalMin.toString()"
          :max="spellSlotsTotalMax.toString()"
          :name="$t('character_sheet.spells.spell_slots.total')"
          :title="$t('character_sheet.spells.spell_slots.total')"
          @blur="
            spellSlotsTotalUpdated++;
            saveCharacter();
          "
        />

        <div
          v-if="spellSlotsUsed.length"
          :key="`used-${spellSlotsTotalUpdated}`"
          class="used-spell-slot-area flex flex-column"
        >
          <p class="used-header my-1">
            {{ $t('character_sheet.spells.spell_slots.used') }}: {{ usedSlots }}/{{
              spellSlotsUsed.length
            }}
          </p>
          <div class="flex flex-wrap justify-center">
            <button
              v-for="(spellSlot, index) in spellSlotsUsed"
              :key="`${props.spellLevel}-${spellSlot}`"
              :class="{ 'active-slot': spellSlot === 1 }"
              class="used-spell-slot ma-2 rounded-circle flex flex-wrap flex-center-row"
              @click="
                setSpellSlotsUsed(index);
                saveCharacter();
              "
            />
          </div>
        </div>
      </div>

      <div class="mb-4 flex flex-wrap justify-center">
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
  </div>
</template>

<style lang="scss" scoped>
.spell-level-display {
  height: 100%;
  width: 100%;

  .spell-slots-area {
    background: $secondary-background;
    width: fit-content;
    max-width: 80%;

    .spell-slots-total {
      width: 150px;

      ::v-deep(.my-input) {
        height: 32px;
        font-size: 24px;
      }
    }

    .used-spell-slot {
      $size: 32px;

      height: $size;
      width: $size;
      background: $primary-background;
      border: none;
      color: $primary-text;

      &:hover {
        @extend .button-hover;

        background: $primary;
      }
    }
    .active-slot {
      background: $primary;
    }
  }
}
</style>
