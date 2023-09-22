<script lang="ts" setup>
import { mdiBottleTonicPlus, mdiCheckBold, mdiSwordCross } from '@mdi/js';
import { useCharacterStore } from '@/stores/character/character.store';
import { useGeneralStore } from '@/stores/general/general.store';
import { useSpellsStore } from '@/stores/character/spells/spells.store';
import { AlertTypeOptions, type Spell, type SpellLevel } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import MyDivider from '@/components/my-components/MyDivider.vue';
import MyInput from '@/components/my-components/MyInput.vue';
import MyListAdder from '@/components/my-components/MyListAdder.vue';
import MyTextarea from '@/components/my-components/MyTextarea.vue';
import SvgIcon from '@jamescoyle/vue-icon';

const characterStore = useCharacterStore();
const generalStore = useGeneralStore();
const spellsStore = useSpellsStore();
const { t } = useI18n();

const emit = defineEmits(['click-outside', 'close']);
const props = defineProps<{
  showModal: boolean;
  spell: Spell;
}>();

const currentSpell = ref<Spell>(props.spell);
const learned = props.spell.characterUUIDs.includes(characterStore.currentCharacter.characterUUID);
const originalSpell = { ...props.spell };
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

const attackSpell = computed(() => currentSpell.value.damageDie || currentSpell.value.damageType);
const dataHasChanged = computed(
  () => JSON.stringify(originalSpell) !== JSON.stringify(currentSpell.value),
);
const healingSpell = computed(() => currentSpell.value.healing);
const invalidSpell = computed(
  () =>
    !currentSpell.value.spellName ||
    currentSpell.value.spellLevel === null ||
    currentSpell.value.spellLevel === undefined,
);

const emitClose = (): void => {
  emit('close');
};
const learnSpell = (): void => {
  spellsStore.learnSpell({
    spellUUID: currentSpell.value.spellUUID,
    characterUUID: characterStore.currentCharacter.characterUUID,
  });
  emitClose();
};
const saveSpell = async (): Promise<void> => {
  if (!currentSpell.value.spellUUID) currentSpell.value.spellUUID = uuidv4();
  if (!currentSpell.value.characterUUIDs.includes(characterStore._currentCharacter.characterUUID))
    currentSpell.value.characterUUIDs.push(characterStore._currentCharacter.characterUUID);

  spellsStore.addSpell(currentSpell.value);

  try {
    generalStore.setLoading({ value: true });
    await spellsStore.saveSpellbook();
    generalStore.setLoading({ value: false });
    emitClose();
  } catch (err) {
    console.error('Could not create spell', err);
    generalStore.setLoading({ value: false });
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('character_sheet.spells.spell_modal.alerts.create_error'),
    });
  }
};
const setSpellLevel = (spellLevel: SpellLevel): void => {
  currentSpell.value.spellLevel = spellLevel;
};
const unlearnSpell = (): void => {
  spellsStore.unlearnSpell({
    spellUUID: currentSpell.value.spellUUID,
    characterUUID: characterStore.currentCharacter.characterUUID,
  });
  emitClose();
};
</script>

<template>
  <div v-if="props.showModal" class="spell-modal flex-center-column">
    <MyCard
      v-click-outside="emitClose"
      class="spell-modal-card px-4 py-8 flex flex-column"
      height="70%"
      width="80%"
    >
      <div class="spell-icon-area flex justify-space-between align-center">
        <div class="icon-left-area flex-center-row">
          <p v-if="learned" class="icon-label learned-spell-icon-label">
            {{ $t('character_sheet.spells.spell_modal.icons.learned') }}:
          </p>
          <SvgIcon v-if="learned" class="learned-spell-icon" type="mdi" :path="mdiCheckBold" />
        </div>

        <div class="icon-right-area flex-center-row">
          <p v-if="attackSpell" class="icon-label attack-spell-icon-label">
            {{ $t('character_sheet.spells.spell_modal.icons.attack') }}:
          </p>
          <SvgIcon v-if="attackSpell" class="attack-spell-icon" type="mdi" :path="mdiSwordCross" />

          <p v-if="healingSpell" class="icon-label healing-spell-icon-label ml-4">
            {{ $t('character_sheet.spells.spell_modal.icons.healing') }}:
          </p>
          <SvgIcon
            v-if="healingSpell"
            class="healing-spell-icon"
            type="mdi"
            :path="mdiBottleTonicPlus"
          />
        </div>
      </div>

      <MyInput
        v-model="currentSpell.spellName"
        class="spell-name"
        type="text"
        :title="$t('character_sheet.spells.spell_modal.inputs.name')"
        :name="`${$t('character_sheet.spells.spell_modal.inputs.name')}*`"
        large
      />

      <div class="spell-details-area my-4 overflow flex flex-grow-1 flex-column">
        <div class="spell-level-area mt-2 flex flex-center-column">
          <h2 class="spell-level-header subheader mb-2">
            {{ $t('character_sheet.spells.spell_modal.spell_level') }}*
          </h2>
          <div class="spell-level-selections flex flex-wrap justify-center">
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
          <MyDivider />

          <div class="subsection spell-details-area flex flex-wrap flex-column">
            <h2 class="details-header subheader mt-0">
              {{ $t('character_sheet.spells.spell_modal.spell_details') }}
            </h2>
            <div class="details-section saving-throw-and-school mt-n2 flex">
              <MyInput
                v-model="currentSpell.savingThrow"
                class="details-input saving-throw"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.saving_throw')"
                :name="$t('character_sheet.spells.spell_modal.inputs.saving_throw')"
              />
              <MyInput
                v-model="currentSpell.school"
                class="details-input school"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.school')"
                :name="$t('character_sheet.spells.spell_modal.inputs.school')"
              />
            </div>

            <div class="details-section casting-time-range-area-and-duration flex">
              <MyInput
                v-model="currentSpell.castingTime"
                class="details-input casting-time"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.casting_time')"
                :name="$t('character_sheet.spells.spell_modal.inputs.casting_time')"
              />
              <MyInput
                v-model="currentSpell.rangeArea"
                class="details-input range-area"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.range_area')"
                :name="$t('character_sheet.spells.spell_modal.inputs.range_area')"
              />
              <MyInput
                v-model="currentSpell.duration"
                class="details-input duration"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.duration')"
                :name="$t('character_sheet.spells.spell_modal.inputs.duration')"
              />
            </div>

            <div class="details-section components mt-6 flex flex-column">
              <h2 class="details-header subheader mt-0 mb-2">
                {{ $t('character_sheet.spells.spell_modal.components') }}
              </h2>
              <MyListAdder v-model="currentSpell.components" class="spell-components" />
            </div>
          </div>
          <MyDivider />

          <div class="subsection damage-healing-area flex flex-wrap flex-column">
            <h2 class="effect-header subheader mt-0">
              {{ $t('character_sheet.spells.spell_modal.spell_effects') }}
            </h2>
            <div class="details-section damage flex">
              <MyInput
                v-model="currentSpell.damageDie"
                class="details-input damage-die"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.damage_die')"
                :name="$t('character_sheet.spells.spell_modal.inputs.damage_die')"
              />
              <MyInput
                v-model="currentSpell.damageType"
                class="details-input damage-type"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.damage_type')"
                :name="$t('character_sheet.spells.spell_modal.inputs.damage_type')"
              />
            </div>

            <div class="details-section healing flex">
              <MyInput
                v-model="currentSpell.healing"
                class="details-input healing-die"
                type="text"
                :title="$t('character_sheet.spells.spell_modal.inputs.healing_die')"
                :name="$t('character_sheet.spells.spell_modal.inputs.healing_die')"
              />
            </div>
          </div>
          <MyDivider />

          <h2 class="description-header subheader mt-0">
            {{ $t('character_sheet.spells.spell_modal.description') }}
          </h2>
          <MyTextarea
            v-model="currentSpell.description"
            class="textarea-input description"
            :name="$t('character_sheet.spells.spell_modal.inputs.description')"
          />
          <MyTextarea
            v-model="currentSpell.atHigherLevels"
            class="textarea-input at-higher-levels"
            :name="$t('character_sheet.spells.spell_modal.inputs.at_higher_levels')"
          />
        </div>
      </div>

      <div class="spell-modal-footer flex flex-wrap justify-end">
        <!-- TODO: Hide Logic -->
        <MyButton class="modal-button cancel-button" @click="emitClose">
          {{ $t('character_sheet.spells.spell_modal.buttons.cancel') }}
        </MyButton>
        <MyButton class="modal-button learn-button" @click="learnSpell">
          {{ $t('character_sheet.spells.spell_modal.buttons.learn') }}
        </MyButton>
        <MyButton class="modal-button unlearn-button" @click="unlearnSpell">
          {{ $t('character_sheet.spells.spell_modal.buttons.unlearn') }}
        </MyButton>
        <MyButton
          class="modal-button save-button"
          :disabled="invalidSpell || !dataHasChanged"
          @click="saveSpell"
        >
          {{ $t('character_sheet.spells.spell_modal.buttons.save') }}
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

    .subsection {
      width: 100%;

      .details-input {
        @extend .ma-2;
      }
    }

    .components,
    .textarea-input,
    ::v-deep(.my-divider) {
      width: calc(100% - 20px);
    }

    .components {
      @extend .mx-2;
    }

    .textarea-input {
      @extend .ma-2;
    }
  }

  .spell-modal-footer {
    .modal-button {
      @extend .ma-2;
    }
  }
}

@media (max-width: 950px) {
  .details-section {
    flex-wrap: wrap;
  }
}
</style>
