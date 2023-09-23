<script lang="ts" setup>
import { mdiBottleTonicPlus, mdiCheckBold, mdiSwordCross } from '@mdi/js';
import type { Spell } from '@/types';
import { useCharacterStore } from '@/stores/character/character.store';

import SvgIcon from '@jamescoyle/vue-icon';

const characterStore = useCharacterStore();

interface Props {
  spell: Spell;
  disableIfLearned?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  disableIfLearned: false,
});

const attackSpell = props.spell.damageDie || props.spell.damageType;
const healingSpell = props.spell.healing;
const learned = props.spell.characterUUIDs.includes(characterStore.currentCharacter.characterUUID);
</script>

<template>
  <button
    class="spell-display rounded flex flex-column"
    :disabled="props.disableIfLearned && learned"
  >
    <div class="spell-icon-area flex justify-space-between align-center">
      <div class="icon-left-area">
        <svg-icon v-if="learned" class="learned-spell-icon" type="mdi" :path="mdiCheckBold" />
      </div>

      <div class="icon-right-area">
        <svg-icon v-if="attackSpell" class="attack-spell-icon" type="mdi" :path="mdiSwordCross" />
        <svg-icon
          v-if="healingSpell"
          class="healing-spell-icon ml-1"
          type="mdi"
          :path="mdiBottleTonicPlus"
        />
      </div>
    </div>

    <div class="spell-details-area flex flex-grow-1 flex-column">
      <h2 class="spell-name subheader my-0 px-2">{{ props.spell.spellName }}</h2>

      <div class="casting-details mt-2">
        <p class="casting-text my-0">
          {{ props.spell.castingTime }}
          <span
            v-if="props.spell.castingTime && (props.spell.rangeArea || props.spell?.savingThrow)"
          >
            |
          </span>
          {{ props.spell.rangeArea }}
          <span v-if="props.spell.rangeArea && props.spell.savingThrow">|</span>
          {{ props.spell.savingThrow }}
        </p>
      </div>

      <div class="roll-details mt-4 flex flex-grow-1 justify-center align-start">
        <div v-if="attackSpell" class="details-area attack-details">
          <p class="details-header attack-header">
            {{ $t('character_sheet.spells.spell_carousel.roll_details.damage') }}
          </p>
          <p class="details-roll attack-roll">{{ props.spell.damageDie }}</p>
          <p class="attack-type">{{ props.spell.damageType }}</p>
        </div>

        <div v-if="healingSpell" class="details-area healing-details">
          <p class="details-header healing-header">
            {{ $t('character_sheet.spells.spell_carousel.roll_details.healing') }}
          </p>
          <p class="details-roll healing-roll">{{ props.spell.healing }}</p>
        </div>
      </div>
    </div>
  </button>
</template>

<style lang="scss" scoped>
.spell-display {
  $size: 240px;

  max-height: $size;
  min-height: $size;
  max-width: $size;
  min-width: $size;
  background: $secondary-background;
  border: solid 5px $primary;
  color: $primary-text;

  &:hover {
    @extend .button-hover;

    background: $primary;
  }
  &:disabled {
    box-shadow: none;
    border-color: transparent;
    background: lighten($primary-background, 10%);
    color: darken($primary-text, 50%);
  }
  &:disabled:hover {
    @extend .button-hover-disabled;

    background: lighten($primary-background, 10%);
  }

  p {
    font-size: 18px;
  }

  .spell-icon-area {
    width: 100%;
  }

  .spell-details-area {
    max-width: 100%;
    min-width: 100%;

    .spell-name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .casting-details {
      display: -webkit-box;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }

    .roll-details {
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

          font-size: 28px;
          font-weight: bold;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100px;
        }
      }
    }
  }
}
</style>
