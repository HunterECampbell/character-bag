<template>
  <section id="character-creation-races" class="card">
    <h1 id="creation-races-header" class="card-header">
      {{ $t("character_creation.races.title") }}
    </h1>

    <section id="race-cards-area">
      <div class="race-card card" v-for="race in races" :key="race.id">
        <p class="race-name">{{ race.name }}</p>
        <component class="race-icon" :is="race.icon" />
      </div>
    </section>
  </section>
</template>

<script>
import racesJSON from "@/dataJSON/racesJSON";

export default {
  name: "CharacterCreationRaces",
  computed: {
    races() {
      return racesJSON;
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#character-creation-races {
  #race-cards-area {
    display: flex;
    flex-direction: row;
    justify-content: center;
    text-align: center;
    flex-wrap: wrap;

    .race-card {
      height: 250px;
      width: 250px;
      display: flex;
      justify-content: center;
      align-items: center;
      align-self: center;
      border: solid 4px transparent;
      background: var(--primary-color-transparent);
      margin: 24px;
      padding: 0;
      transition-duration: 0.3s;
      cursor: pointer;

      &:hover {
        border: solid 4px var(--primary-text-color);
      }

      .race-name {
        font-size: 32px;
        color: var(--primary-text-color);
        margin: 8px 0;
      }

      .race-icon {
        padding: 8px 0;
        fill: var(--primary-text-color);
      }
    }
  }
}
</style>
