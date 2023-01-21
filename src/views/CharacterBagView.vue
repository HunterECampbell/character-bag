<script lang="ts" setup>
import BagAddCharacterIcon from '@/assets/svg-components/bag-add-character-icon.vue';
import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';
</script>

<template>
  <div id="character-bag-view" class="size-100-percent flex flex-column align-center">
    <my-button
      id="create-new-character-button"
      class="rounded-circle my-4"
      :title="$t('character_bag.buttons.titles.create_new')"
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
