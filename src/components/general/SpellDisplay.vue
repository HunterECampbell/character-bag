<script lang="ts" setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { mdiBottleTonicPlus, mdiCheckBold, mdiClose, mdiSwordCross } from '@mdi/js';
import { useSpellsStore } from '@/stores/spells';

import SpellData from '@/components/spellLibrary/SpellData.vue';

import type { Spell, SpellLevel } from '@/global-types';

export interface Props {
  spell: Spell;
  spellLevel: SpellLevel;
  disabled?: boolean;
  disableLearnForgetButton?: boolean;
  learnedSpellIDs?: string[];
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  disableLearnForgetButton: false,
  learnedSpellIDs: (): string[] => [],
});

const emit = defineEmits(['spell-forgotten', 'spell-learned', 'spell-modal-open']);

const route = useRoute();

const spellsStore = useSpellsStore();

const iconSize = '24px';
const showSpellData = ref(false);
const spellDisplaySize = '175px';

const closeModal = (): void => {
  showSpellData.value = false;
  emit('spell-modal-open', false);
};
const openModalWithSpellData = (): void => {
  showSpellData.value = true;
  emit('spell-modal-open', true);
};
</script>

<template>
  <div>
    <v-btn
      class="spell-display ma-2 pa-0 rounded-lg d-flex justify-center align-center text-center"
      :class="{
        'learned-border':
          componentProps.learnedSpellIDs &&
          componentProps.learnedSpellIDs.includes(componentProps.spell.id) &&
          route.name === 'SpellLibraryView',
      }"
      :elevation="componentProps.disabled ? 0 : 4"
      :disabled="componentProps.disabled"
      :title="`${componentProps.spell.name} ${$t('general_labels.button')}`"
      :height="spellDisplaySize"
      :width="spellDisplaySize"
      color="primary"
      @click="openModalWithSpellData"
    >
      <div class="spell-icons-area d-flex justify-end">
        <v-tooltip
          v-if="
            componentProps.learnedSpellIDs &&
            componentProps.learnedSpellIDs.includes(componentProps.spell.id)
          "
          location="bottom"
        >
          <template #activator="{ props }">
            <v-icon
              v-bind="props"
              class="learned-icon"
              :icon="mdiCheckBold"
              :size="iconSize"
              color="primary-text-color"
            />
          </template>
          <span>{{ $t('spell_library.tooltips.learned_spell') }}</span>
        </v-tooltip>

        <v-spacer />

        <v-tooltip v-if="componentProps.spell.damage" location="bottom">
          <template #activator="{ props }">
            <v-icon
              v-bind="props"
              class="attack-icon"
              :icon="mdiSwordCross"
              :size="iconSize"
              color="primary-text-color"
            />
          </template>
          <span>{{ $t('spell_library.tooltips.attack_spell') }}</span>
        </v-tooltip>

        <v-tooltip v-if="componentProps.spell.healing" location="bottom">
          <template #activator="{ props }">
            <v-icon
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

    <v-overlay
      id="spell-data-modal"
      v-model="showSpellData"
      class="d-flex justify-center align-center"
      width="100%"
      height="100%"
      :scrim="route.name !== 'CharacterCreationView'"
    >
      <v-card
        id="spell-data-card"
        v-click-outside="closeModal"
        class="pa-4 elevation-4 rounded-lg"
        color="global-white"
        location="center"
      >
        <div id="spell-data-header-area" class="pb-4">
          <h1 id="spell-data-header" class="text-center">
            {{ componentProps.spell.name }}
          </h1>

          <v-btn
            class="close-modal-button"
            :title="$t('spell_library.buttons.titles.close')"
            color="primary"
            :icon="mdiClose"
            @click="closeModal"
          />
        </div>

        <div id="spell-data-body-area" class="overflow-auto">
          <SpellData :spellData="componentProps.spell" />
        </div>

        <div id="spell-data-footer-area" class="pt-6 d-flex justify-end">
          <v-btn
            v-if="!componentProps.learnedSpellIDs?.includes(componentProps.spell.id)"
            id="learn-cantrip-button"
            :title="$t('spell_library.buttons.titles.learn_spell')"
            color="primary"
            :disabled="componentProps.disableLearnForgetButton"
            @click="
              spellsStore.learnSpell({
                level: componentProps.spellLevel,
                payload: componentProps.spell,
              });
              emit('spell-learned', componentProps.spell);
              closeModal();
            "
          >
            {{ $t('spell_library.buttons.learn_spell') }}
          </v-btn>
          <v-btn
            v-else
            id="unlearn-cantrip-button"
            :title="$t('spell_library.buttons.titles.forget_spell')"
            color="error"
            :disabled="componentProps.disableLearnForgetButton"
            @click="
              spellsStore.forgetSpell({
                level: componentProps.spellLevel,
                payload: componentProps.spell,
              });
              emit('spell-forgotten', componentProps.spell);
              closeModal();
            "
          >
            {{ $t('spell_library.buttons.forget_spell') }}
          </v-btn>
        </div>
      </v-card>
    </v-overlay>
  </div>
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
.learned-border {
  border: solid 4px var(--secondary-text-color);
}

.spell-name {
  font-size: 16px;
  color: var(--primary-text-color);
  white-space: pre-wrap;
}

#spell-data-card {
  width: 70%;
  height: 80%;
  max-height: 80%;

  .close-modal-button {
    position: absolute;
    top: 15px;
    right: 16px;
  }

  #spell-data-body-area {
    height: 85%;
  }
}

@media (max-width: $phone) {
  #spell-data-card {
    width: 90%;

    #spell-data-body-area {
      height: 80%;
    }
  }
}
</style>
