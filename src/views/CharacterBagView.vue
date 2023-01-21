<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useCharacterStore } from '@/stores/character/character.store';
import { useGeneralStore } from '@/stores/general/general.store';
import { useUserStore } from '@/stores/user/user.store';
import { RouteNameOptions } from '@/types';
import { v4 as uuidv4 } from 'uuid';

import BagAddCharacterIcon from '@/assets/svg-components/bag-add-character-icon.vue';
import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';

const characterStore = useCharacterStore();
const generalStore = useGeneralStore();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

const createNewCharacter = async (): Promise<void> => {
  const characterUUID = uuidv4();
  generalStore.setLoading(true, t('character_bag.loading_message'));

  try {
    await characterStore.createNewCharacter(userStore.userData.uuid, characterUUID);
    generalStore.setLoading(false);
    router.push({ name: RouteNameOptions.CharacterSheet, params: { characterUUID } });
  } catch (err) {
    generalStore.setLoading(false);
    generalStore.showAlertModal('error', t('character_bag.alert_message'));
    console.error('Could not create new character.', err);
  }
};
</script>

<template>
  <div id="character-bag-view" class="size-100-percent flex flex-column align-center">
    <my-button
      id="create-new-character-button"
      class="rounded-circle my-4"
      :title="$t('character_bag.buttons.titles.create_new')"
      @click="createNewCharacter"
    >
      <BagAddCharacterIcon id="add-character-icon" />
    </my-button>
    <my-card id="characters-area" width="80%" height="70%"></my-card>
  </div>
</template>

<style lang="scss" scoped>
#character-bag-view {
  $create-new-size: 150px;
  #create-new-character-button {
    &:hover {
      background: lighten($primary, 5%);
    }

    height: $create-new-size;
    width: $create-new-size;
    background: $primary;

    #add-character-icon {
      stroke: white;
      height: 115px;
    }
  }
}
</style>
