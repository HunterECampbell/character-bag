<template>
  <section id="aarakocra-race">
    <button
      class="card"
      :title="`${aarakocra.name} ${$t(
        'character_creation.races.buttons.titles.default'
      )}`"
      @click="showRaceData = true"
    >
      <p class="race-name">{{ aarakocra.name }}</p>
      <!-- <Aarakocra /> -->
    </button>
  </section>
</template>

<script>
// import { aarakocra } from "@/dataJSON/racesJSON";
// import Aarakocra from "@/assets/icons/RaceIcons/Aarakocra.vue";

export default {
  name: "AarakocraRace",
  components: {
    // Aarakocra,
  },
  data() {
    return {
      aarakocra: {
        // id: 1,
        name: this.$t("races.aarakocra"),
        // icon: "Aarakocra",
        // racialTraits: {
        //   stats: {
        //     dexterity: 2,
        //     wisdom: 1,
        //   },
        //   size: this.$t("sizes.medium"),
        //   speed: `5 ${this.$t("general_labels.squares")}`,
        //   languages: [this.$t("languages.common")],
        //   general: [
        //     {
        //       title: this.$t("racial_traits.flight"),
        //       value: `10 ${this.$t("general_labels.squares")}`,
        //     },
        //     {
        //       title: this.$t("racial_traits.talons"),
        //       value: `1d4 + ${this.$t("stats.abbreviated.strength")}`,
        //     },
        //   ],
        // },
      },
      showRaceData: false,
    };
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";
</style>
