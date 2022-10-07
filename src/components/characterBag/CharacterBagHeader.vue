<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCharactersStore } from '@/stores/characters';

import BagAddCharacterIcon from '@/assets/icons/BagIcons/BagAddCharacterIcon.vue';
import DragAndDropIcon from '@/assets/icons/GeneralIcons/DragAndDropIcon.vue';

const charactersStore = useCharactersStore();
const route = useRoute();
const router = useRouter();
const screenSize = ref(0);

onMounted(() => {
  screenSize.value = window.innerWidth;
});

const routeTo = (routeName: string) => {
  if (route.name !== routeName) router.push({ name: routeName });
  else window.location.reload();
};
</script>

<template>
  <div id="character-bag-header" class="d-flex justify-center mt-8">
    <div id="character-bag-left-area" class="w-33" />

    <div id="character-bag-center-area" class="w-33 d-flex justify-center align-center">
      <v-btn
        v-if="!charactersStore.draggingGetter"
        id="add-character-button"
        class="rounded-circle elevation-8 d-flex justify-center align-center"
        :title="$t('character_bag.buttons.titles.create_new_character')"
        color="primary"
        height="121px"
        width="121px"
        @click="routeTo('CharacterCreationView')"
      >
        <BagAddCharacterIcon id="add-character-icon-button" />
      </v-btn>

      <h1 v-else id="reordering-header">
        {{ $t('character_bag.reordering') }}
      </h1>
    </div>

    <div id="character-bag-right-area" class="w-33 d-flex justify-end">
      <v-btn
        v-if="charactersStore.charactersGetter.length > 1 && screenSize > 900"
        id="drag-and-drop-button"
        class="mr-6"
        :title="$t('character_bag.buttons.titles.reorder_characters')"
        color="primary"
        height="48px"
        width="48px"
        icon
        @click="charactersStore.setDragging(!charactersStore.draggingGetter)"
      >
        <DragAndDropIcon id="drag-and-drop-icon" class="mr-1" />
      </v-btn>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#character-bag-header {
  height: 170px;

  #add-character-icon-button {
    stroke: var(--primary-text-color);
  }

  #drag-and-drop-icon {
    height: 28px;
    width: 28px;
    fill: var(--primary-text-color);
    stroke: var(--primary-text-color);
  }
}
</style>
