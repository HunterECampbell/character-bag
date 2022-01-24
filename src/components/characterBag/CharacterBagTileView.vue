<template>
  <div id="character-bag-tile-view">
    <section id="characters-area" class="card">
      <button
        class="character-card card"
        :class="`${character.color}`"
        tabindex="0"
        v-for="character in characters"
        :key="character.uuid"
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
    </section>
  </div>
</template>

<script>
import { mapMutations } from "vuex";

export default {
  name: "CharacterBagTileView",
  props: {
    characters: {
      type: Array,
      required: true,
    },
  },
  mounted() {
    const characterCards = document.querySelectorAll(".character-card");
    characterCards.forEach((card) => {
      this.setElementBackgroundColor({
        element: card,
      });
    });
  },
  methods: {
    ...mapMutations("general", ["setElementBackgroundColor"]),
    openCharacter(uuid) {
      // TODO: Open character
      console.log("UUID:", uuid);
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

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
