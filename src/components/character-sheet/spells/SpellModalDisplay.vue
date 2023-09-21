<script lang="ts" setup>
import { mdiBottleTonicPlus, mdiCheckBold, mdiSwordCross } from '@mdi/js';
import { useCharacterStore } from '@/stores/character/character.store';
import type { Spell, SpellLevel } from '@/types';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import MyInput from '@/components/my-components/MyInput.vue';
import SvgIcon from '@jamescoyle/vue-icon';

const characterStore = useCharacterStore();
const { t } = useI18n();

const emit = defineEmits(['click-outside', 'close']);
const props = defineProps<{
  showModal: boolean;
  spell: Spell;
}>();

const attackSpell = props.spell.damageDie || props.spell.damageType;
const currentSpell = ref<Spell>(props.spell);
const healingSpell = props.spell.healing;
const learned = props.spell.characterUUIDs.includes(characterStore.currentCharacter.characterUUID);
const spellLevelLabels: string[] = [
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

const createSpell = (): void => {
  console.log('create spell click');
};
const emitClickOutside = (): void => {
  emit('click-outside');
};
const emitClose = (): void => {
  console.log('close');
  emit('close');
};
const learnSpell = (): void => {
  console.log('learn spell click');
};
const setSpellLevel = (spellLevel: SpellLevel): void => {
  currentSpell.value.spellLevel = spellLevel;
};
const unlearnSpell = (): void => {
  console.log('unlearn spell click');
};
</script>

<template>
  <div v-if="props.showModal" class="spell-modal flex-center-column">
    <MyCard
      v-click-outside="emitClickOutside"
      class="spell-modal-card px-4 py-8 flex flex-column"
      height="50%"
      width="80%"
    >
      <div class="spell-icon-area flex justify-space-between align-center">
        <div class="icon-left-area flex-center-row">
          <p v-if="learned" class="icon-label learned-spell-icon-label">
            {{ $t('character_sheet.spells.spell_modal.icons.learned') }}:
          </p>
          <svg-icon v-if="learned" class="learned-spell-icon" type="mdi" :path="mdiCheckBold" />
        </div>

        <div class="icon-right-area flex-center-row">
          <p v-if="attackSpell" class="icon-label attack-spell-icon-label">
            {{ $t('character_sheet.spells.spell_modal.icons.attack') }}:
          </p>
          <svg-icon v-if="attackSpell" class="attack-spell-icon" type="mdi" :path="mdiSwordCross" />
          <p v-if="healingSpell" class="icon-label healing-spell-icon-label ml-4">
            {{ $t('character_sheet.spells.spell_modal.icons.healing') }}:
          </p>
          <svg-icon
            v-if="healingSpell"
            class="healing-spell-icon ml-1"
            type="mdi"
            :path="mdiBottleTonicPlus"
          />
        </div>
      </div>

      <div class="spell-details-area py-4 overflow flex flex-grow-1 flex-column">
        {{ currentSpell }}
        <MyInput
          v-model="currentSpell.spellName"
          class="spell-name"
          type="text"
          :title="$t('character_sheet.spells.spell_modal.inputs.name')"
          :name="$t('character_sheet.spells.spell_modal.inputs.name')"
          large
        />

        <div class="spell-level-area flex flex-center-column">
          <h2 class="spell-level-header subheader mb-2">
            {{ $t('character_sheet.spells.spell_modal.spell_level') }}
          </h2>
          <div class="spell-level-selections flex flex-wrap">
            <button
              v-for="level in spellLevelLabels"
              :key="level"
              :class="{
                'active-spell-level-button':
                  currentSpell.spellLevel === spellLevelLabels.indexOf(level),
              }"
              class="spell-level-button rounded-circle ma-1"
              @click="setSpellLevel(spellLevelLabels.indexOf(level) as SpellLevel)"
            >
              {{ level }}
            </button>
          </div>
        </div>
      </div>

      <div class="spell-modal-footer flex flex-wrap justify-end">
        <!-- TODO: Hide Logic -->
        <MyButton class="modal-button cancel-button" @click="emitClose">
          {{ $t('character_sheet.spells.spell_modal.buttons.cancel') }}
        </MyButton>
        <MyButton class="modal-button create-button" @click="createSpell">
          {{ $t('character_sheet.spells.spell_modal.buttons.create') }}
        </MyButton>
        <MyButton class="modal-button learn-button" @click="learnSpell">
          {{ $t('character_sheet.spells.spell_modal.buttons.learn') }}
        </MyButton>
        <MyButton class="modal-button unlearn-button" @click="unlearnSpell">
          {{ $t('character_sheet.spells.spell_modal.buttons.unlearn') }}
        </MyButton>
      </div>
    </MyCard>
  </div>
</template>

<style lang="scss" scoped>
.spell-modal {
  height: 100vh;
  width: 100vw;
  position: absolute;
  z-index: 10000;
  background: rgba(black, 0.4);
  backdrop-filter: blur(4px);

  .spell-modal-card {
    .icon-label {
      @extend .my-0;
      @extend .mr-1;
    }

    .spell-level-button {
      $size: 48px;

      height: $size;
      width: $size;
      background: $primary-background;
      border: none;
      color: $primary-text;
      font-size: 18px;

      &:hover {
        @extend .button-hover;

        background: $primary;
      }
    }
    .active-spell-level-button {
      background: $primary;
    }
  }

  .spell-modal-footer {
    .modal-button {
      @extend .ma-2;
    }
  }
}
</style>
