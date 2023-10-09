<script lang="ts" setup>
import { useCharacterStore } from '@/stores/character/character.store';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from '@/stores/user/user.store';
import { AlertTypeOptions, RouteNameOptions } from '@/types';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import NotesArea from '@/components/character-sheet/NotesArea.vue';

import GeneralDeleteCharacterIcon from '@/assets/svg-components/general-delete-character-icon.vue';
import MyButtonIconWithLabel from '@/components/my-components/MyButtonIconWithLabel.vue';
import MyDivider from '@/components/my-components/MyDivider.vue';
import MyModal from '@/components/my-components/MyModal.vue';

const characterStore = useCharacterStore();
const generalStore = useGeneralStore();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

const showDeleteModal = ref(false);

const deleteCharacter = async (): Promise<void> => {
  generalStore.setLoading({ value: true, message: t('character_sheet.delete.loading_message') });

  try {
    await characterStore.deleteCharacter({
      userID: userStore.userData.id,
      characterUUID: characterStore.currentCharacter.characterUUID,
    });
    toggleDeleteModal();
    generalStore.setLoading({ value: false });
    router.push({ name: RouteNameOptions.CharacterBag });
  } catch (err) {
    toggleDeleteModal();
    generalStore.setLoading({ value: false });
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('character_sheet.delete.alert_message'),
    });
  }
};
const toggleDeleteModal = (): void => {
  showDeleteModal.value = !showDeleteModal.value;
};
</script>

<template>
  <div id="notes-view" class="flex flex-column">
    <NotesArea class="flex-grow-1" />
    <MyDivider />

    <MyButtonIconWithLabel
      id="delete-character-button"
      :label="$t('character_sheet.delete.buttons.title')"
      @click="toggleDeleteModal"
    >
      <GeneralDeleteCharacterIcon id="delete-character-icon" />
    </MyButtonIconWithLabel>
  </div>

  <MyModal
    v-if="showDeleteModal"
    id="delete-character-modal"
    width="80%"
    :finish-button-label="$t('character_sheet.delete.buttons.delete')"
    @click-outside="toggleDeleteModal"
    @cancel-click="toggleDeleteModal"
    @finish-click="deleteCharacter"
  >
    <GeneralDeleteCharacterIcon id="delete-modal-icon" class="mx-auto mb-2" />
    <h1 id="delete-modal-header" class="modal-header ma-0">
      {{ $t('character_sheet.delete.title') }}
      {{ characterStore.currentCharacter.name || $t('character_sheet.delete.placeholder_title') }}
    </h1>

    <p class="delete-modal-message mt-12 mb-8">{{ $t('character_sheet.delete.message') }}</p>
  </MyModal>
</template>

<style lang="scss" scoped>
#notes-view {
  height: 100%;
}

#delete-character-button {
  &:hover {
    background: $error;
  }

  border-color: $error;
  margin: 0 auto 8px auto;

  #delete-character-icon {
    height: 65px;
  }
}

#delete-character-modal {
  position: absolute;
  top: 0;
  left: 0;

  ::v-deep(.my-modal-card) {
    border-color: $error;
  }

  ::v-deep(.my-modal-finish-button) {
    &:hover {
      background: lighten($error, 3%);
    }

    border-color: transparent;
    background: $error;
  }

  #delete-modal-icon {
    width: 65px;
  }

  .delete-modal-message {
    font-size: 32px;
  }
}
</style>
