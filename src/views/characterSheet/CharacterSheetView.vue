<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { emptyCharacterMock } from '@/mocks/allCharacters';
import { useCharacterStore } from '@/stores/character/character.store';
import { useGeneralStore } from '@/stores/general/general.store';
import { useHealthAndRestsStore } from '@/stores/character/healthAndRests/healthAndRests.store';
import { useUserStore } from '@/stores/user/user.store';
import { AlertTypeOptions, type RouteName, RouteNameOptions } from '@/types';

import GeneralDeleteCharacterIcon from '@/assets/svg-components/general-delete-character-icon.vue';
import MyButton from '@/components/my-components/MyButton.vue';
import MyButtonIconWithLabel from '@/components/my-components/MyButtonIconWithLabel.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import MyDivider from '@/components/my-components/MyDivider.vue';
import MyModal from '@/components/my-components/MyModal.vue';

import CoinsArea from '@/components/character-sheet/CoinsArea.vue';
import AbilityScores from '@/components/character-sheet/AbilityScores.vue';
import SkillsArea from '@/components/character-sheet/SkillsArea.vue';
import InventoryArea from '@/components/character-sheet/InventoryArea.vue';
import NotesArea from '@/components/character-sheet/NotesArea.vue';

const characterStore = useCharacterStore();
const generalStore = useGeneralStore();
const healthAndRestsStore = useHealthAndRestsStore();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

useHead({
  title: t('pages.character_sheet'),
  meta: [
    {
      name: 'description',
      content: t('pages.meta_tags.character_sheet.content'),
    },
  ],
});

onMounted(async () => {
  const currentPath: string = router.currentRoute.value.path;
  const params: string[] = currentPath.split('/').filter((path: string) => path);

  const availableTabs: Record<string, RouteName> = {
    'character-details': RouteNameOptions.CharacterDetails,
    combat: RouteNameOptions.Combat,
    'skills-and-attributes': RouteNameOptions.SkillsAndAttributes,
    inventory: RouteNameOptions.Inventory,
    notes: RouteNameOptions.Notes,
  };
  currentTab.value = availableTabs[params[2]];

  if (!characterStore.currentCharacter.characterUUID) {
    const urlCharacterUUID = params[1];

    await characterStore.getCharacter({
      userID: userStore.userData.id,
      characterUUID: urlCharacterUUID,
    });
  }
});
onBeforeUnmount(() => {
  characterStore.setCurrentCharacterData(emptyCharacterMock);
});

const currentTab = ref<RouteName>();
const showDeleteModal = ref(false);

const changeTabs = (tab: RouteName) => {
  currentTab.value = tab;
  router.push({ name: tab });
};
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
  <my-card
    id="character-sheet-view"
    class="pa-4 pb-6 overflow flex flex-column"
    height="90%"
    width="80%"
  >
    <div id="tabs-area" class="mt-1 mb-8 flex flex-wrap justify-center">
      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.CharacterDetails }"
        width="200px"
        @click="changeTabs(RouteNameOptions.CharacterDetails)"
      >
        {{ $t('character_sheet.tabs.character_details') }}
      </MyButton>

      <MyButton
        :key="currentTab"
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.Combat }"
        width="200px"
        @click="changeTabs(RouteNameOptions.Combat)"
      >
        {{ $t('character_sheet.tabs.combat') }}
      </MyButton>

      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.SkillsAndAttributes }"
        width="200px"
        @click="changeTabs(RouteNameOptions.SkillsAndAttributes)"
      >
        {{ $t('character_sheet.tabs.skills_and_attributes') }}
      </MyButton>

      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.Inventory }"
        width="200px"
        @click="changeTabs(RouteNameOptions.Inventory)"
      >
        {{ $t('character_sheet.tabs.inventory') }}
      </MyButton>

      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.Notes }"
        width="200px"
        @click="changeTabs(RouteNameOptions.Notes)"
      >
        {{ $t('character_sheet.tabs.notes') }}
      </MyButton>
    </div>

    <div id="character-sheet-body" class="flex-grow-1">
      <router-view />
    </div>

    <!--
    <CoinsArea />
    <MyDivider />

    <AbilityScores />
    <MyDivider />

    <SkillsArea />
    <MyDivider />

    <InventoryArea />
    <MyDivider />

    <NotesArea />
    <MyDivider /> -->

    <MyDivider />

    <my-button-icon-with-label
      id="delete-character-button"
      :label="$t('character_sheet.delete.buttons.title')"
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
    <GeneralDeleteCharacterIcon id="delete-modal-icon" class="mx-auto mb-2" />
    <h1 id="delete-modal-header" class="modal-header ma-0">
      {{ $t('character_sheet.delete.title') }}
      {{ characterStore.currentCharacter.name || $t('character_sheet.delete.placeholder_title') }}
    </h1>

    <p class="delete-modal-message mt-12 mb-8">{{ $t('character_sheet.delete.message') }}</p>
  </my-modal>
</template>

<style lang="scss" scoped>
#tabs-area {
  .character-sheet-tab {
    @extend .ma-2;
  }
  .active-tab {
    background: $primary;
  }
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
