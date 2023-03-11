<script lang="ts" setup>
import { computed, onBeforeMount, onUnmounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { isEqual } from 'lodash';
import { useCharacterStore } from '@/stores/character/character.store';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from '@/stores/user/user.store';
import { AlertTypeOptions, RouteNameOptions, type BasicCharacter } from '@/types';

import BagAddCharacterIcon from '@/assets/svg-components/bag-add-character-icon.vue';
import ButtonBasicCharacter from '@/components/general/ButtonBasicCharacter.vue';
import GeneralDragAndDropIcon from '@/assets/svg-components/general-drag-and-drop-icon.vue';
import MyButton from '@/components/my-components/MyButton.vue';
import MyButtonIcon from '@/components/my-components/MyButtonIcon.vue';
import MyCard from '@/components/my-components/MyCard.vue';
import draggable from 'vuedraggable';

const characterStore = useCharacterStore();
const generalStore = useGeneralStore();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

onBeforeMount(async () => {
  generalStore.setLoading({
    value: true,
    message: t('character_bag.loading_messages.all_characters'),
  });

  try {
    await characterStore.getAllCharacters(userStore.userData.id);
    generalStore.setLoading({ value: false });
  } catch (err) {
    generalStore.setLoading({ value: false });
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('character_bag.alert_messages.all_characters'),
    });
    console.error('Could not retrieve characters.', err);
  }
});
onUnmounted(async () => {
  if (isDirty()) characterStore.reorderCharacters(userStore.userData.id);
});

const dragging = ref(false);
const dragOptions = {
  animation: 200,
  fallbackTolerance: 5,
  forceFallback: true,
  scrollSensitivity: 150,
  scrollSpeed: 25,
  touchStartThreshold: 5,
};
let originalCharacters = characterStore.allCharacters;

const allCharacters = computed({
  get(): BasicCharacter[] {
    return characterStore.allCharacters;
  },
  set(payload: BasicCharacter[]): void {
    characterStore.setAllCharacters(payload);
  },
});

const createNewCharacter = async (): Promise<void> => {
  generalStore.setLoading({
    value: true,
    message: t('character_bag.loading_messages.new_character'),
  });

  try {
    await characterStore.createNewCharacter(userStore.userData.id);
    generalStore.setLoading({ value: false });
    router.push({
      name: RouteNameOptions.CharacterSheet,
      params: { characterUUID: characterStore.currentCharacter.characterUUID },
    });
  } catch (err) {
    generalStore.setLoading({ value: false });
    generalStore.showAlertModal({
      type: AlertTypeOptions.Error,
      message: t('character_bag.alert_messages.new_character'),
    });
    console.error('Could not create new character.', err);
  }
};
const getCharacter = async (userID: string, character: BasicCharacter): Promise<void> => {
  if (!dragging.value) {
    generalStore.setLoading({
      value: true,
      message: `${t('character_bag.loading_messages.get_character.start')} ${character.name}${t(
        'character_bag.loading_messages.get_character.end',
      )}`,
    });

    try {
      await characterStore.getCharacter({ userID, characterUUID: character.characterUUID });
      router.push({
        name: RouteNameOptions.CharacterSheet,
        params: { characterUUID: character.characterUUID },
      });
      generalStore.setLoading({ value: false });
    } catch (err) {
      generalStore.setLoading({ value: false });
      generalStore.showAlertModal({
        type: AlertTypeOptions.Error,
        message: `${t('character_bag.alert_messages.get_character')} ${character.name}`,
      });
      console.error('Could not retrieve character.', err);
    }
  }
};
const isDirty = (): boolean => {
  return !isEqual(originalCharacters, characterStore.allCharacters);
};
const toggleDragging = (): void => {
  dragging.value = !dragging.value;
  if (isDirty()) {
    characterStore.reorderCharacters(userStore.userData.id);
    originalCharacters = characterStore.allCharacters;
  }
};
</script>

<template>
  <div id="character-bag-view" class="size-100-percent overflow flex flex-column align-center">
    <my-button
      v-if="!dragging"
      id="create-new-character-button"
      class="rounded-circle my-4"
      :title="$t('character_bag.buttons.titles.create_new')"
      @click="createNewCharacter"
    >
      <BagAddCharacterIcon id="add-character-icon" />
    </my-button>
    <div v-else id="reordering-title-area" class="my-4 flex-center-column">
      <h1 id="reordering-title">{{ $t('character_bag.reordering') }}</h1>
    </div>

    <my-button-icon
      id="reorder-characters-button"
      class="raised mt-n16 mb-4"
      :title="$t('character_bag.buttons.titles.reorder')"
      @click="toggleDragging"
    >
      <GeneralDragAndDropIcon id="drag-and-drop-icon" />
    </my-button-icon>

    <my-card id="characters-area" class="mb-4 flex-center-column" width="80%" height="70%">
      <draggable
        v-model="allCharacters"
        v-bind="dragOptions"
        class="draggable-step overflow flex-center-row flex-wrap"
        item-key="uuid"
        :disabled="!dragging"
      >
        <template #item="{ element }">
          <ButtonBasicCharacter
            :key="element.uuid"
            class="ma-3"
            :class="{ dragging }"
            :basic-character="element"
            @click="getCharacter(userStore.userData.id, element)"
          />
        </template>
      </draggable>
    </my-card>
  </div>
</template>

<style lang="scss" scoped>
#character-bag-view {
  $create-new-size: 150px;
  #create-new-character-button {
    height: $create-new-size;
    width: $create-new-size;

    #add-character-icon {
      stroke: white;
      height: 115px;
    }
  }

  #reordering-title-area {
    min-height: $create-new-size;
  }

  #reorder-characters-button {
    position: relative;
    margin-left: 75%;

    #drag-and-drop-icon {
      fill: white;
      width: 28px;
    }
  }

  .dragging:hover {
    cursor: move;
  }
}

@media (max-height: $phone) {
  $create-new-size-phone: 100px;
  #create-new-character-button {
    height: $create-new-size-phone !important;
    width: $create-new-size-phone !important;

    #add-character-icon {
      height: 75px !important;
    }
  }

  #reordering-title-area {
    min-height: $create-new-size-phone !important;
  }
}
</style>
