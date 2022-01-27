<template>
  <section class="racial-traits-area">
    <div
      class="racial-trait card"
      v-for="(stat, index) in Object.entries(racialData.racialTraits.stats)"
      :key="`stats-${index}`"
    >
      <p class="racial-trait-title">{{ $t(`stats.${stat[0]}`) }}</p>
      <p class="racial-trait-value-number">+{{ stat[1] }}</p>
    </div>

    <div
      class="racial-trait card"
      v-for="(skill, index) in Object.entries(racialData.racialTraits.skills)"
      :key="`skills-${index}`"
    >
      <p class="racial-trait-title">{{ $t(`skills.${skill[0]}`) }}</p>
      <p class="racial-trait-value-number">+{{ skill[1] }}</p>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">{{ $t("general_labels.resistances") }}</p>
      <li
        v-for="(resistance, index) in Object.entries(
          racialData.racialTraits.resistances
        )"
        :key="`resistances-${index}`"
        class="racial-trait-value-list"
      >
        {{ resistance[1] }}
      </li>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">{{ $t("general_labels.speed") }}</p>
      <p class="racial-trait-value-number">
        {{ racialData.racialTraits.speed }}
      </p>
    </div>

    <div
      class="racial-trait card"
      v-for="(item, index) in Object.entries(racialData.racialTraits.general)"
      :key="`general-items-${index}`"
    >
      <p class="racial-trait-title">
        {{ item[1].title }}
      </p>
      <p class="racial-trait-value-text">{{ item[1].value }}</p>
    </div>
  </section>
</template>

<script>
import resizeTextForClassOfElements from "@/helperFunctions/resizeTextForClassOfElements";

export default {
  name: "RacialTraits",
  data() {
    return {
      racialData: {
        id: 2,
        name: this.$t("races.aasimar"),
        icon: "Aasimar",
        racialTraits: {
          stats: {
            charisma: 2,
            wisdom: 2,
          },
          skills: {
            perception: 2,
          },
          resistances: [
            this.$t("damage_types.acid"),
            this.$t("damage_types.cold"),
            this.$t("damage_types.lightning"),
            this.$t("damage_types.thunder"),
          ],
          spells: [{ id: 1, name: "Daylight" }], // TODO Get ID (Spell: Daylight)
          speed: 30,
          general: [
            { title: this.$t("racial_traits.dark_vision"), value: 60 },
            {
              title: this.$t("racial_traits.talons"),
              value: `1d4 + 5`,
            },
            {
              title: this.$t("racial_traits.brute_force.title"),
              value: this.$t("racial_traits.brute_force.description"),
            },
            {
              title: this.$t("racial_traits.charge.title"),
              value: this.$t("racial_traits.charge.description"),
            },
          ],
        },
      },
    };
  },
  mounted() {
    resizeTextForClassOfElements(
      document.querySelectorAll(".racial-trait-value-text"),
      20,
      48
    );
  },
  methods: {
    resizeText(elements, minSize = 10, maxSize = 250, step = 1, unit = "px") {
      const isOverflown = ({ clientHeight, scrollHeight }) =>
        scrollHeight > clientHeight;

      elements.forEach((el) => {
        let i = minSize;
        let overflow = false;

        const parent = el.parentNode;

        while (!overflow && i < maxSize) {
          el.style.fontSize = `${i}${unit}`;
          overflow = isOverflown(parent);

          if (!overflow) i += step;
        }

        // revert to last state where no overflow happened
        el.style.fontSize = `${i - step}${unit}`;
      });
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

.racial-traits-area {
  display: flex;
  flex-wrap: wrap;

  .racial-trait {
    display: flex;
    flex-direction: column;
    text-align: center;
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
