<template>
  <div id="character-bag-tile-view">
    <section id="characters-area" class="card">
      <div
        class="character-card card"
        :class="`${character.color}`"
        tabindex="0"
        v-for="character in characters"
        :key="character.uuid"
        @click="openCharacter(character.uuid)"
        @keydown.enter="openCharacter(character.uuid)"
      >
        <h2 class="character-header">{{ character.name }}</h2>
        <p class="character-subheader">
          {{ character.race }} | {{ character.class }}
        </p>
        <component
          :is="require(`@/assets/icons/RaceIcons/${character.race}.svg`)"
        />
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "CharacterBagTileView",
  props: {
    characters: {
      type: Array,
      required: true,
    },
  },
  methods: {
    openCharacter(uuid) {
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
      height: 250px;
      width: 250px;
      margin: 24px;
      background: var(--primary-color-transparent);
      border: solid 4px transparent;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
      transition-duration: 0.3s;
      cursor: pointer;

      &:hover {
        border: solid 4px var(--primary-text-color);
      }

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
        fill: var(--primary-text-color);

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
