<template>
  <div id="character-bag-tile-view">
    <draggable
      id="characters-area"
      class="card"
      v-model="charactersList"
      :disabled="!dragging"
      v-bind="dragOptions"
      @start="setAllElementBackgroundColors('.sortable-fallback')"
    >
      <button
        class="character-card card"
        :class="[`${character.color}`, { dragging }]"
        tabindex="0"
        v-for="character in characters"
        :key="character.uuid"
        :title="`${$t('character_bag.buttons.titles.character_start')} ${
          character.name
        } ${$t('character_bag.buttons.titles.character_end')}`"
        @click="openCharacter(character.uuid)"
      >
        <h2 class="character-header">{{ character.name }}</h2>
        <p class="character-subheader">
          {{ character.race }} | {{ character.class }}
        </p>
        <component
          :is="require(`@/assets/icons/RaceIcons/${character.race}.svg`)"
        />
      </button>
    </draggable>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from "vuex";
import draggable from "vuedraggable";

export default {
  name: "CharacterBagTileView",
  components: {
    draggable,
  },
  mounted() {
    this.setAllElementBackgroundColors(".character-card");
  },
  computed: {
    ...mapGetters("characters", ["characters", "dragging"]),
    charactersList: {
      get() {
        return this.characters;
      },
      set(payload) {
        this.setCharacters(payload);
      },
    },
    dragOptions() {
      return {
        animation: 200,
        group: "characters",
        touchStartThreshold: 5,
        fallbackTolerance: 5,
        scrollSensitivity: 150,
        scrollSpeed: 25,
        forceFallback: true,
      };
    },
  },
  methods: {
    ...mapMutations("characters", ["setCharacters"]),
    ...mapMutations("general", ["setElementBackgroundColor"]),
    openCharacter(uuid) {
      // TODO: Open character
      if (!this.dragging) {
        console.log("UUID:", uuid);
      }
    },
    setAllElementBackgroundColors(element) {
      const characterCards = document.querySelectorAll(element);
      characterCards.forEach((card) => {
        this.setElementBackgroundColor({
          element: card,
        });
      });
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

// .sortable-fallback {
//   display: none !important;
// }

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
    padding: 32px 24px;

    .character-card {
      height: 290px;
      width: 290px;
      margin: 24px;
      border: solid 4px transparent;
      background: transparent;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      color: white;
      transition-duration: 0.3s;
      cursor: pointer;

      .character-header {
        margin: 0;
        font-size: 24px;
      }

      .character-subheader {
        margin-top: 4px;
        margin-bottom: 8px;
        font-size: 16px;
      }

      svg {
        height: 200px;
        width: 200px;
        margin-left: 50px;
        margin-top: 12px;
        fill: white;

        path {
          transform: scale(0.45);
        }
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
