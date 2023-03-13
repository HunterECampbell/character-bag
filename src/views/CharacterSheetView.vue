<script lang="ts" setup>
import { onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { isEqual } from 'lodash';
import { emptyCharacterMock } from '@/mocks/allCharacters';
import { useCharacterStore } from '@/stores/character/character.store';
import { useGeneralStore } from '@/stores/general/general.store';
import { useHealthAndRestsStore } from '@/stores/character/healthAndRests/healthAndRests.store';
import { useUserStore } from '@/stores/user/user.store';
import { AlertTypeOptions, RouteNameOptions } from '@/types';

import GeneralDeleteCharacterIcon from '@/assets/svg-components/general-delete-character-icon.vue';
import MyButtonIconWithLabel from '@/components/my-components/MyButtonIconWithLabel.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import MyDivider from '@/components/my-components/MyDivider.vue';
import MyModal from '@/components/my-components/MyModal.vue';

import NameAndXP from '@/components/character-sheet/NameAndXP.vue';
import HealthAndRests from '@/components/character-sheet/HealthAndRests.vue';
import DeathSaves from '@/components/character-sheet/DeathSaves.vue';
import QuickStats from '@/components/character-sheet/QuickStats.vue';
import EquipmentArea from '@/components/character-sheet/EquipmentArea.vue';
import SpellsArea from '@/components/character-sheet/SpellsArea.vue';
import AbilityScores from '@/components/character-sheet/AbilityScores.vue';
import SkillsArea from '@/components/character-sheet/SkillsArea.vue';
import RacialTraits from '@/components/character-sheet/RacialTraits.vue';
import ClassFeatures from '@/components/character-sheet/ClassFeatures.vue';
import ProficienciesArea from '@/components/character-sheet/ProficienciesArea.vue';
import InventoryArea from '@/components/character-sheet/InventoryArea.vue';
import DescriptionArea from '@/components/character-sheet/DescriptionArea.vue';
import NotesArea from '@/components/character-sheet/NotesArea.vue';

const characterStore = useCharacterStore();
const generalStore = useGeneralStore();
const healthAndRestsStore = useHealthAndRestsStore();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

onBeforeUnmount(() => {
  if (!routingFromDelete.value && isDirty())
    characterStore.saveCharacter(characterStore.currentCharacter);

  characterStore.setCurrentCharacterData(emptyCharacterMock);
});

const fiveMinutes = 5 * 60 * 1000;
setInterval(() => {
  if (isDirty()) {
    characterStore.saveCharacter(characterStore.currentCharacter);
    originalCharacterData = Object.assign({}, characterStore.currentCharacter);
  }
}, fiveMinutes);

let originalCharacterData = Object.assign({}, characterStore.currentCharacter);
const routingFromDelete = ref(false);
const showDeleteModal = ref(false);

const deleteCharacter = async (): Promise<void> => {
  generalStore.setLoading({ value: true, message: t('character_sheet.delete.loading_message') });

  try {
    await characterStore.deleteCharacter({
      userID: userStore.userData.id,
      characterUUID: characterStore.currentCharacter.characterUUID,
    });
    toggleDeleteModal();
    routingFromDelete.value = true;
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
const isDirty = (): boolean => {
  return !isEqual(originalCharacterData, characterStore.currentCharacter);
};
const toggleDeleteModal = (): void => {
  showDeleteModal.value = !showDeleteModal.value;
};
</script>

<template>
  <my-card
    id="character-sheet-view"
    class="pa-4 pb-6 overflow flex flex-column"
    height="90%"
    width="80%"
  >
    <NameAndXP />
    <my-divider />

    <HealthAndRests />
    <my-divider />

    <DeathSaves v-if="healthAndRestsStore.currentHP === 0" />
    <my-divider v-if="healthAndRestsStore.currentHP === 0" />

    <QuickStats />
    <my-divider />

    <EquipmentArea />
    <my-divider />

    <SpellsArea />
    <my-divider />

    <AbilityScores />
    <my-divider />

    <SkillsArea />
    <my-divider />

    <RacialTraits />
    <my-divider />

    <ClassFeatures />
    <my-divider />

    <ProficienciesArea />
    <my-divider />

    <InventoryArea />
    <my-divider />

    <DescriptionArea />
    <my-divider />

    <NotesArea />
    <my-divider />

    <my-button-icon-with-label
      id="delete-character-button"
      :label="$t('character_sheet.delete.buttons.delete')"
      @click="toggleDeleteModal"
    >
      <GeneralDeleteCharacterIcon id="delete-character-icon" />
    </my-button-icon-with-label>
  </my-card>

  <my-modal
    v-if="showDeleteModal"
    id="delete-character-modal"
    width="80%"
    :finish-button-label="$t('character_sheet.delete.buttons.delete')"
    @click-outside="toggleDeleteModal"
    @cancel-click="toggleDeleteModal"
    @finish-click="deleteCharacter"
  >
    <h1 id="delete-modal-header" class="modal-header ma-0">
      {{ $t('character_sheet.delete.title') }}
      {{ characterStore.currentCharacter.name || $t('character_sheet.delete.placeholder_title') }}
    </h1>

    <p class="delete-modal-message mt-12 mb-8">{{ $t('character_sheet.delete.message') }}</p>
  </my-modal>
</template>

<style lang="scss" scoped>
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

  .delete-modal-message {
    font-size: 32px;
  }
}
</style>
