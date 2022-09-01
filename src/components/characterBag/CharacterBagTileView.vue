<template>
  <div id="character-bag-tile-view">
    <draggable
      id="characters-area"
      v-model="charactersList"
      class="card"
      :disabled="!dragging"
      :scroll-sensitivity="150"
      :scroll-speed="50"
      @start="setAllElementBackgroundColors('.sortable-fallback')"
      @end="setAllElementBackgroundColors('.character-card')"
    >
      <button
        v-for="character in characters"
        :key="character.uuid"
        class="character-card card"
        :class="[`${character.color}`, { dragging }]"
        tabindex="0"
        :title="`${$t('character_bag.buttons.titles.character_start')} ${character.name} ${$t(
          'character_bag.buttons.titles.character_end',
        )}`"
        @click="openCharacter(character.uuid)"
      >
        <h2 class="character-header">
          {{ character.name }}
        </h2>
        <p class="character-subheader">{{ character.race }} | {{ character.class }}</p>
        <component :is="character.icon" />
      </button>
    </draggable>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex';
import draggable from 'vuedraggable';

export default {
  name: 'CharacterBagTileView',
  components: {
    draggable,
  },
  computed: {
    ...mapGetters('characters', ['characters', 'dragging']),
    charactersList: {
      get() {
        return this.characters;
      },
      set(payload) {
        this.setCharacters(payload);
      },
    },
  },
  mounted() {
    this.setAllElementBackgroundColors('.character-card');
  },
  methods: {
    ...mapMutations('characters', ['setCharacters']),
    ...mapMutations('general', ['setElementBackgroundColor']),
    openCharacter(uuid) {
      // TODO: Open character
      if (!this.dragging) {
        console.log('UUID:', uuid);
      }
    },
    setAllElementBackgroundColors(element) {
      const characterCards = document.querySelectorAll(element);
      characterCards.forEach((card) => {
        this.setElementBackgroundColor({
          element: card,
          elementIndex: 2,
        });
      });
    },
  },
};
</script>

<style lang="scss" scoped>
#character-bag-tile-view {
  max-height: 65%;
  padding: 0 32px;

  #characters-area {
    height: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    overflow: auto;
    justify-content: center;
    align-items: center;

    .character-card {
      height: 250px;
      width: 250px;
      margin: 24px;
      border: solid 4px transparent;
      background: transparent;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
      z-index: 0;
      position: relative;
      transition-duration: 0.3s;
      cursor: pointer;

      .character-header {
        margin: 0;
        font-size: 24px;
        color: $global-white;
      }

      .character-subheader {
        margin-top: 4px;
        margin-bottom: 8px;
        font-size: 16px;
        color: $global-white;
      }

      svg {
        margin: 8px 0;
        fill: white;
        height: 80%;
      }
    }
    .dragging {
      cursor: move;
    }
  }
}

@media (max-width: $phone) {
  #character-bag-tile-view {
    max-height: 60%;
    padding: 0 8px;

    .character-card {
      margin: 8px !important;
    }
  }
}
</style>
