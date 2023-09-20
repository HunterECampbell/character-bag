<script lang="ts" setup>
import { ref } from 'vue';
import { useSpellsStore } from '@/stores/character/spells/spells.store';

import MyButton from '@/components/my-components/MyButton.vue';
import MyModal from '@/components/my-components/MyModal.vue';

const spellsStore = useSpellsStore();

const showCreateModal = ref(false);

const cancelCreateSpellbook = (): void => {
  showCreateModal.value = false;
};
const createSpellbook = async (): Promise<void> => {
  await spellsStore.createSpellbook();
};
const lookForSpellbook = async (): Promise<void> => {
  await spellsStore.getSpellbook();
};
const openCreateModal = (): void => {
  showCreateModal.value = true;
};
</script>

<template>
  <section id="null-spellbook" class="flex-row justify-center">
    <p id="null-header" class="subheader">
      {{ $t('character_sheet.spells.null_spellbook.message') }}
    </p>

    <div id="actions-area" class="mx-auto flex justify-space-between flex-wrap">
      <div id="left-area">
        <MyButton @click="lookForSpellbook">{{
          $t('character_sheet.spells.null_spellbook.buttons.find')
        }}</MyButton>
      </div>
      <div id="right-area">
        <MyButton @click="openCreateModal">
          {{ $t('character_sheet.spells.null_spellbook.buttons.create') }}
        </MyButton>
      </div>
    </div>

    <MyModal
      v-if="showCreateModal"
      id="create-modal"
      class="modal"
      width="60%"
      :finish-button-label="$t('character_sheet.spells.null_spellbook.buttons.create')"
      @click-outside="cancelCreateSpellbook"
      @cancel-click="cancelCreateSpellbook"
      @finish-click="createSpellbook"
    >
      <h1 id="create-modal-title" class="subheader ma-0">
        {{ $t('character_sheet.spells.null_spellbook.warning') }}
      </h1>
    </MyModal>
  </section>
</template>

<style lang="scss" scoped>
#null-spellbook {
  #actions-area {
    $width: 450px;

    max-width: 450px;
  }

  .modal {
    position: absolute;
    top: 0;
    left: 0;
  }
}

@media (max-width: 475px) {
  #actions-area {
    justify-content: center;

    ::v-deep(.my-button):first-child {
      margin-bottom: 16px;
    }
  }
}
</style>
