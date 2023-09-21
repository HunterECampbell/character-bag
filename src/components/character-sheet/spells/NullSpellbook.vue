<script lang="ts" setup>
import { ref } from 'vue';
import { useSpellsStore } from '@/stores/character/spells/spells.store';

import MyButton from '@/components/my-components/MyButton.vue';
import MyModal from '@/components/my-components/MyModal.vue';
import NavMenuSpellLibraryIcon from '@/assets/svg-components/nav-menu-spell-library-icon.vue';

const spellsStore = useSpellsStore();

const lookingForSpellbook = ref(false);
const showNotFoundMessage = ref(false);
const showCreateModal = ref(false);

const cancelCreateSpellbook = (): void => {
  showCreateModal.value = false;
};
const createSpellbook = async (): Promise<void> => {
  await spellsStore.createSpellbook();
};
const lookForSpellbook = async (): Promise<void> => {
  try {
    lookingForSpellbook.value = true;
    await spellsStore.getSpellbook();
    lookingForSpellbook.value = false;

    if (spellsStore.spellbook === null) {
      showNotFoundMessage.value = true;
      setTimeout(() => {
        showNotFoundMessage.value = false;
      }, 3000);
    }
  } catch (err) {
    console.error('There was an error searching for the spellbook', err);
    lookingForSpellbook.value = false;
  }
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
        <MyButton :disabled="lookingForSpellbook || showNotFoundMessage" @click="lookForSpellbook">
          {{
            lookingForSpellbook
              ? $t('character_sheet.spells.null_spellbook.buttons.searching')
              : $t('character_sheet.spells.null_spellbook.buttons.find')
          }}
        </MyButton>
        <p
          :class="{
            'hide-not-found-message': !showNotFoundMessage,
          }"
          class="mt-2 mb-0"
        >
          {{ $t('character_sheet.spells.null_spellbook.not_found') }}
        </p>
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
      :finish-button-label="$t('character_sheet.spells.null_spellbook.buttons.create_abbreviated')"
      @click-outside="cancelCreateSpellbook"
      @cancel-click="cancelCreateSpellbook"
      @finish-click="createSpellbook"
    >
      <NavMenuSpellLibraryIcon id="spellbook-icon" class="mx-auto mt-2 mb-5" />
      <h1 id="create-modal-header" class="header ma-0">
        {{ $t('character_sheet.spells.null_spellbook.buttons.create') }}
      </h1>

      <p id="create-modal-message" class="subheader mt-4">
        {{ $t('character_sheet.spells.null_spellbook.warning') }}
      </p>
    </MyModal>
  </section>
</template>

<style lang="scss" scoped>
#null-spellbook {
  #actions-area {
    $width: 450px;

    max-width: 450px;

    .hide-not-found-message {
      visibility: hidden;
    }
  }

  .modal {
    position: absolute;
    top: 0;
    left: 0;

    #spellbook-icon {
      fill: white;
      width: 150px;
    }
  }
}

@media (max-width: 475px) {
  #actions-area {
    justify-content: center;

    #left-area,
    #right-area {
      margin-bottom: 16px;
    }
  }
}
</style>
