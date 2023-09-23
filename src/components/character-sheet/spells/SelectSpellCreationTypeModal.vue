<script lang="ts" setup>
import { mdiBookEdit } from '@mdi/js';
import { useSpellsStore } from '@/stores/character/spells/spells.store';

import BagAiIcon from '@/assets/svg-components/bag-ai-icon.vue';
import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import NavMenuSpellLibraryIconVue from '@/assets/svg-components/nav-menu-spell-library-icon.vue';
import SvgIcon from '@jamescoyle/vue-icon';

const emit = defineEmits(['ai-create', 'close', 'manually-create', 'select-from-spellbook']);
const props = defineProps<{
  showModal: boolean;
}>();

const spellsStore = useSpellsStore();

const emitAICreate = (): void => {
  emit('ai-create');
};
const emitClose = (): void => {
  emit('close');
};
const emitManuallyCreate = (): void => {
  emit('manually-create');
};
const emitSelectFromSpellbook = (): void => {
  emit('select-from-spellbook');
};
</script>

<template>
  <div
    v-if="props.showModal"
    class="select-spell-creation-type-modal spell-modal flex-center-column"
  >
    <MyCard
      v-click-outside="emitClose"
      class="spell-modal-card px-4 py-8 flex flex-column"
      height="60%"
      width="80%"
    >
      <div class="spell-modal-header">
        <h1 class="header mb-8">{{ $t('character_sheet.spells.create_type_modal.header') }}</h1>
      </div>

      <div class="spell-modal-body overflow flex-grow-1 flex flex-center-row flex-wrap">
        <div v-if="false" class="type-area ai-type-area">
          <BagAiIcon class="type-icon ai-icon" />

          <div class="type-body">
            <h2 class="type-subheader subheader">
              {{ $t('character_sheet.spells.create_type_modal.type_headers.ai') }}
            </h2>
            <p class="type-message">
              {{ $t('character_sheet.spells.create_type_modal.type_messages.ai') }}
            </p>
          </div>

          <MyButton class="type-button ai-button" @click="emitAICreate">
            {{ $t('character_sheet.spells.create_type_modal.buttons.ai') }}
          </MyButton>
        </div>

        <div v-if="spellsStore.spellbook.spellbook.length" class="type-area select-type-area">
          <NavMenuSpellLibraryIconVue class="type-icon select-icon" />

          <div class="type-body">
            <h2 class="type-subheader subheader">
              {{ $t('character_sheet.spells.create_type_modal.type_headers.select') }}
            </h2>
            <p class="type-message">
              {{ $t('character_sheet.spells.create_type_modal.type_messages.select') }}
            </p>
          </div>

          <MyButton class="type-button ai-button" @click="emitSelectFromSpellbook">
            {{ $t('character_sheet.spells.create_type_modal.buttons.select') }}
          </MyButton>
        </div>

        <div class="type-area manual-type-area">
          <SvgIcon class="type-icon learned-spell-icon" type="mdi" :path="mdiBookEdit" />

          <div class="type-body">
            <h2 class="type-subheader subheader">
              {{ $t('character_sheet.spells.create_type_modal.type_headers.manual') }}
            </h2>
            <p class="type-message">
              {{ $t('character_sheet.spells.create_type_modal.type_messages.manual') }}
            </p>
          </div>

          <MyButton class="type-button ai-button" @click="emitManuallyCreate">
            {{ $t('character_sheet.spells.create_type_modal.buttons.manual') }}
          </MyButton>
        </div>
      </div>

      <div class="spell-modal-footer flex flex-wrap justify-end">
        <MyButton class="modal-button cancel-button" @click="emitClose">
          {{ $t('character_sheet.spells.create_type_modal.buttons.cancel') }}
        </MyButton>
      </div>
    </MyCard>
  </div>
</template>

<style lang="scss" scoped>
.spell-modal {
  height: 100vh;
  width: 100vw;
  top: 0;
  left: 0;
  position: absolute;
  z-index: 10000;
  background: rgba(black, 0.4);
  backdrop-filter: blur(4px);

  .spell-modal-body {
    .type-area {
      @extend .ma-8;
      @extend .flex;
      @extend .flex-column;
      @extend .align-center;
      @extend .flex-grow-1;

      .type-icon {
        $size: 100px;

        width: $size;
        height: $size;
      }
      .select-icon {
        fill: $primary-text;
      }

      .type-subheader {
        @extend .mb-2;
      }

      .type-message {
        @extend .ma-0;
        @extend .text-center;

        font-size: 16px;
        max-width: 300px;
      }

      .type-button {
        @extend .mt-6;
      }
    }
  }
}

@media (min-width: 1293px) {
  .type-body {
    height: 90px;
  }
}
</style>
