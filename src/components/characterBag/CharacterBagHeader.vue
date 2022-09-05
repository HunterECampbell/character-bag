<template>
  <div id="character-bag-header">
    <div id="character-bag-left-area" class="header-section" />

    <div id="character-bag-center-area" class="header-section">
      <button
        v-if="!dragging"
        id="add-character-button"
        :title="$t('character_bag.buttons.titles.create_new_character')"
        @click="routeTo('CharacterCreation')"
      >
        <BagAddCharacterIcon id="add-character-icon-button" />
      </button>

      <h1 v-else id="reordering-header">
        {{ $t('character_bag.reordering') }}
      </h1>
    </div>

    <div id="character-bag-right-area" class="header-section">
      <button
        v-if="characters.length > 1 && screenSize > 900"
        id="drag-and-drop-button"
        class="icon-button-with-background"
        type="button"
        :title="$t('character_bag.buttons.titles.reorder_characters')"
        @click="setDragging(!dragging)"
      >
        <DragAndDropIcon id="drag-and-drop-icon" />
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex';

export default {
  name: 'CharacterBagHeader',
  data() {
    return {
      screenSize: 0,
    };
  },
  computed: {
    ...mapGetters('characters', ['characters', 'dragging']),
  },
  created() {
    this.screenSize = window.innerWidth;
  },
  methods: {
    ...mapMutations('characters', ['setDragging']),
    routeTo(routeName) {
      if (this.$route.name !== routeName) this.$router.push({ name: routeName });
      else window.location.reload();
    },
  },
};
</script>

<style lang="scss" scoped>
#character-bag-header {
  display: flex;
  justify-content: center;
  margin-top: 32px;
  height: 170px;

  .header-section {
    width: 33%;
  }

  #character-bag-center-area {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 48px;

    #add-character-button {
      height: 121px;
      width: 121px;
      border-radius: 50%;
      background: var(--primary-color);
      box-shadow: $box-shadow;
      display: flex;
      justify-content: center;
      align-items: center;

      &:hover {
        background: var(--primary-color-lighter);
      }

      #add-character-icon-button {
        stroke: var(--primary-text-color);
      }
    }
  }

  #character-bag-right-area {
    display: flex;
    justify-content: flex-end;

    #drag-and-drop-button {
      margin-right: 24px;

      #drag-and-drop-icon {
        height: 28px;
        width: 28px;
        margin-right: 4px;
        fill: var(--primary-text-color);
        stroke: var(--primary-text-color);
      }
    }
  }
}
</style>
