<script lang="ts" setup>
import { mdiBottleTonicPlus, mdiCheckBold, mdiSwordCross } from '@mdi/js';

import type { Spell } from '@/global-types';

export interface Props {
  learnedSpellIDs: string[];
  spell: Spell;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const spellDisplaySize = '175px';
const iconSize = '24px';
</script>

<template>
  <v-btn
    class="spell-display ma-2 pa-0 d-flex justify-center align-center text-center"
    :height="spellDisplaySize"
    :width="spellDisplaySize"
    color="primary"
  >
    <div class="spell-icons-area d-flex justify-end">
      <v-tooltip location="bottom">
        <template #activator="{ props }">
          <v-icon
            v-if="
          componentProps.learnedSpellIDs &&
          componentProps.learnedSpellIDs.includes(componentProps.spell.id as string)
        "
            v-bind="props"
            class="learned-icon"
            :icon="mdiCheckBold"
            :size="iconSize"
            color="primary-text-color"
          />
        </template>
        <span>{{ $t('spell_library.tooltips.learned_spell') }}</span>
      </v-tooltip>

      <v-tooltip location="bottom">
        <template #activator="{ props }">
          <v-icon
            v-if="componentProps.spell.damage"
            v-bind="props"
            class="attack-icon"
            :icon="mdiSwordCross"
            :size="iconSize"
            color="primary-text-color"
          />
        </template>
        <span>{{ $t('spell_library.tooltips.attack_spell') }}</span>
      </v-tooltip>

      <v-tooltip location="bottom">
        <template #activator="{ props }">
          <v-icon
            v-if="componentProps.spell.healing"
            v-bind="props"
            class="heal-icon ml-1"
            :icon="mdiBottleTonicPlus"
            :size="iconSize"
            color="primary-text-color"
          />
        </template>
        <span>{{ $t('spell_library.tooltips.healing_spell') }}</span>
      </v-tooltip>
    </div>

    <p class="spell-name my-2 pa-1 text-center">
      {{ componentProps.spell.name }}
    </p>
  </v-btn>
</template>

<style lang="scss" scoped>
.spell-display {
  position: relative;
  border: solid 4px transparent;

  ::v-deep(.v-btn__content) {
    width: 100%;
  }

  .spell-icons-area {
    width: 90%;
    position: absolute;
    top: 4px;
  }
}

.spell-name {
  font-size: 16px;
  color: var(--primary-text-color);
  white-space: pre-wrap;
}
</style>
