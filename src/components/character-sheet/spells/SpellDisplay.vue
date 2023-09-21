<script lang="ts" setup>
import { mdiBottleTonicPlus, mdiCheckBold, mdiSwordCross } from '@mdi/js';
import type { Spell } from '@/types';
import { useCharacterStore } from '@/stores/character/character.store';

import SvgIcon from '@jamescoyle/vue-icon';

const characterStore = useCharacterStore();

const props = defineProps<{
  spell: Spell;
}>();
</script>

<template>
  <button class="spell-display rounded flex flex-column">
    <div class="spell-icon-area flex justify-space-between align-center">
      <div class="icon-left-area">
        <svg-icon
          v-if="spell.characterUUIDs.includes(characterStore.currentCharacter.characterUUID)"
          class="learned-spell-icon"
          type="mdi"
          :path="mdiCheckBold"
        />
      </div>

      <div class="icon-right-area">
        <svg-icon
          v-if="props.spell.damageDie || props.spell.damageType"
          class="attack-spell-icon"
          type="mdi"
          :path="mdiSwordCross"
        />
        <svg-icon
          v-if="props.spell.healing"
          class="attack-spell-icon ml-1"
          type="mdi"
          :path="mdiBottleTonicPlus"
        />
      </div>
    </div>

    <div class="spell-details-area flex flex-column">
      <h2 class="spell-name subheader my-0 px-2">{{ props.spell.spellName }}</h2>

      <div class="casting-details mt-2">
        <p class="casting-text my-0">
          {{ props.spell.castingTime }} | {{ props.spell.rangeArea }} |
          {{ props.spell.savingThrow }}
        </p>
      </div>

      <div class="roll-details flex flex-center-row">
        <div
          v-if="props.spell.damageDie || props.spell.damageType"
          class="details-area attack-details"
        >
          <p class="details-header attack-header">
            {{ $t('character_sheet.spells.spell_carousel.roll_details.damage') }}
          </p>
          <p class="details-roll attack-roll">{{ props.spell.damageDie }}</p>
          <p class="attack-type">{{ props.spell.damageType }}</p>
        </div>

        <div v-if="props.spell.healing" class="details-area healing-details">
          <p class="details-header healing-header">
            {{ $t('character_sheet.spells.spell_carousel.roll_details.healing') }}
          </p>
          <p class="details-roll healing-roll">{{ props.spell.healing }}</p>
        </div>
      </div>
    </div>
  </button>
  <!-- TODO: Spell Modal -->
</template>

<style lang="scss" scoped>
.spell-display {
  $size: 240px;

  max-height: $size;
  min-height: $size;
  max-width: $size;
  min-width: $size;
  background: $secondary-background;
  border: solid 5px transparent;
  color: $primary-text;

  &:hover {
    @extend .button-hover;

    border-color: $primary;
  }

  p {
    font-size: 18px;
  }

  .spell-icon-area {
    width: 100%;
  }

  .spell-details-area {
    flex-grow: 1;

    .spell-name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .roll-details {
      flex-grow: 1;

      .details-area {
        @extend .mx-4;

        .details-header {
          font-size: 20px;
        }

        .details-header,
        .attack-type {
          @extend .my-0;
        }

        .details-roll {
          @extend .mt-1;
          @extend .mb-0;

          font-size: 32px;
          font-weight: bold;
        }
      }
    }
  }
}
</style>
