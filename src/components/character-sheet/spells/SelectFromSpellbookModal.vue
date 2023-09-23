<script lang="ts" setup>
import { ref } from 'vue';

import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import SpellCarousel from './SpellCarousel.vue';

const emit = defineEmits(['close']);
const props = defineProps<{
  showModal: boolean;
}>();

const hideFromChildModal = ref(false);

const emitClose = (): void => {
  emit('close');
};
</script>

<template>
  <div
    v-if="props.showModal"
    :class="{ 'hide-scrim': hideFromChildModal }"
    class="select-from-spellbook-modal spell-modal flex-center-column"
  >
    <MyCard
      v-click-outside="emitClose"
      class="spell-modal-card px-4 py-8 flex flex-column"
      height="70%"
      width="80%"
    >
      <div class="spell-modal-header">
        <h1 class="header mb-8">{{ $t('character_sheet.spells.select_spell_modal.header') }}</h1>
      </div>

      <div class="spell-modal-body overflow flex-grow-1">
        <SpellCarousel
          all-spells
          disable-learned-spells
          use-modal-emits
          @close-spell-selection-modal="hideFromChildModal = true"
          @open-spell-selection-modal="hideFromChildModal = false"
          @officially-close-spell-selection-modal="emitClose"
        />
      </div>

      <div class="spell-modal-footer flex flex-wrap justify-end">
        <MyButton class="modal-button cancel-button" @click="emitClose">
          {{ $t('character_sheet.spells.select_spell_modal.buttons.cancel') }}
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
}
.hide-scrim {
  background: transparent;
  backdrop-filter: none;
}
</style>
