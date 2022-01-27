<template>
  <section class="racial-traits-area">
    <div
      class="racial-trait card"
      v-for="(stat, index) in stats"
      :key="`stats-${index}`"
    >
      <p class="racial-trait-title">{{ $t(`stats.${stat[0]}`) }}</p>
      <p class="racial-trait-value-number">
        <span v-if="stat[0] !== 'additional'">+</span>{{ stat[1] }}
      </p>
    </div>

    <div
      class="racial-trait card"
      v-for="(skill, index) in skills"
      :key="`skills-${index}`"
    >
      <p class="racial-trait-title">{{ $t(`skills.${skill[0]}`) }}</p>
      <p class="racial-trait-value-number">
        <span v-if="skill[0] !== 'additional'">+</span>{{ skill[1] }}
      </p>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">{{ $t("general_labels.speed") }}</p>
      <p class="racial-trait-value-number">
        {{ racialData.racialTraits.speed }}
      </p>
    </div>

    <div
      class="racial-trait card"
      v-for="(item, index) in generalTraits"
      :key="`general-items-${index}`"
    >
      <p class="racial-trait-title">
        {{ item[1].title }}
      </p>
      <p class="racial-trait-value-text">{{ item[1].value }}</p>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">{{ $t("general_labels.resistances") }}</p>
      <div v-if="resistances.length > 0">
        <li
          v-for="(resistance, index) in resistances"
          :key="`resistances-${index}`"
          class="racial-trait-value-list"
        >
          {{ resistance }}
        </li>
      </div>
      <li v-else class="racial-trait-value-list">
        {{ $t("general_labels.na") }}
      </li>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">{{ $t("general_labels.proficiencies") }}</p>
      <div v-if="proficiencies.length > 0">
        <li
          v-for="(proficiency, index) in proficiencies"
          :key="`proficiency-${index}`"
          class="racial-trait-value-list"
        >
          {{ proficiency }}
        </li>
      </div>
      <li v-else class="racial-trait-value-list">
        {{ $t("general_labels.na") }}
      </li>
    </div>

    <div class="racial-trait card" v-if="languages.length > 0">
      <p class="racial-trait-title">{{ $t("general_labels.languages") }}</p>
      <li
        v-for="(language, index) in languages"
        :key="`language-${index}`"
        class="racial-trait-value-list"
      >
        {{ language }}
      </li>
    </div>

    <div class="racial-trait card" v-if="spells.length > 0">
      <p class="racial-trait-title">{{ $t("general_labels.spells") }}</p>
      <li
        v-for="(spell, index) in spells"
        :key="`spell-${index}`"
        class="racial-trait-value-list"
      >
        {{ spell[1].name }}
      </li>
    </div>
  </section>
</template>

<script>
import resizeTextForClassOfElements from "@/helperFunctions/resizeTextForClassOfElements";

export default {
  name: "RacialTraits",
  props: {
    racialData: {
      type: Object,
      required: true,
    },
  },
  // data() {
  //   return {
  //     racialData: {
  //       id: 2,
  //       name: this.$t("races.aasimar"),
  //       icon: "Aasimar",
  //       racialTraits: {
  //         stats: {
  //           charisma: 2,
  //           wisdom: 2,
  //         },
  //         skills: {
  //           perception: 2,
  //         },
  //         resistances: [
  //           this.$t("damage_types.acid"),
  //           this.$t("damage_types.cold"),
  //           this.$t("damage_types.lightning"),
  //           this.$t("damage_types.thunder"),
  //         ],
  //         spells: [{ id: 1, name: "Daylight" }], // TODO Get ID (Spell: Daylight)
  //         speed: 30,
  //         general: [
  //           { title: this.$t("racial_traits.dark_vision"), value: 60 },
  //           {
  //             title: this.$t("racial_traits.talons"),
  //             value: `1d4 + 5`,
  //           },
  //           {
  //             title: this.$t("racial_traits.brute_force.title"),
  //             value: this.$t("racial_traits.brute_force.description"),
  //           },
  //           {
  //             title: this.$t("racial_traits.charge.title"),
  //             value: this.$t("racial_traits.charge.description"),
  //           },
  //         ],
  //       },
  //     },
  //   };
  // },
  computed: {
    generalTraits() {
      return this.racialData.racialTraits.general
        ? Object.entries(this.racialData.racialTraits.general)
        : [];
    },
    languages() {
      return this.racialData.racialTraits.languages ?? [];
    },
    proficiencies() {
      return this.racialData.racialTraits.proficiencies ?? [];
    },
    resistances() {
      return this.racialData.racialTraits.resistances ?? [];
    },
    skills() {
      return this.racialData.racialTraits.skills
        ? Object.entries(this.racialData.racialTraits.skills)
        : [];
    },
    spells() {
      return this.racialData.racialTraits.spells
        ? Object.entries(this.racialData.racialTraits.spells)
        : [];
    },
    stats() {
      return this.racialData.racialTraits.stats
        ? Object.entries(this.racialData.racialTraits.stats)
        : [];
    },
  },
  mounted() {
    resizeTextForClassOfElements(
      document.querySelectorAll(".racial-trait-value-text")
    );
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

.racial-traits-area {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;

  .racial-trait {
    display: flex;
    flex-direction: column;
    text-align: center;
    background: var(--primary-color-transparent);
    height: 150px;
    width: 150px;
    margin: 16px;

    .racial-trait-title {
      font-size: 28px;
      margin-top: 0;
      margin-bottom: 4px;
    }

    .racial-trait-value-number {
      font-size: 48px;
      margin: auto;
    }
    .racial-trait-value-list {
      font-size: 20px;
      text-align: left;
    }
    .racial-trait-value-text {
      margin: auto;
      max-height: 80%;
      padding: 16px 0;
    }
  }
}
</style>
