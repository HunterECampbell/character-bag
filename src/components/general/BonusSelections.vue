<template>
  <div class="bonus-selections">
    <h1 class="bonus-header card-header">
      {{ $t("general_labels.select_bonus") }}
    </h1>

    <div class="bonus-section" v-if="stats.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ stats.amount }}
        {{
          stats.amount === 1
            ? $t("general_labels.stat")
            : $t("general_labels.stats")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          class="bonus-item card"
          :class="{ selected: bonuses.stats.selected.includes(stat) }"
          v-for="(stat, index) in stats.choices"
          :key="`stat-bonus-${index}`"
          :title="`${stat} ${$t(
            'character_creation.races.modal.buttons.titles.stats_bonus'
          )}`"
          :disabled="
            !bonuses.stats.selected.includes(stat) && bonuses.stats.amount === 0
          "
          @click="updateStatsSelections(stat)"
        >
          <p class="bonus-item-label">{{ stat }}</p>
        </button>
      </div>
    </div>

    <div class="bonus-section" v-if="languages.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ languages.amount }}
        {{
          languages.amount === 1
            ? $t("general_labels.language")
            : $t("general_labels.languages")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          class="bonus-item card"
          :class="{ selected: bonuses.languages.selected.includes(language) }"
          v-for="(language, index) in languages.choices"
          :key="`language-bonus-${index}`"
          :title="`${language} ${$t(
            'character_creation.races.modal.buttons.titles.languages_bonus'
          )}`"
          :disabled="
            !bonuses.languages.selected.includes(language) &&
            bonuses.languages.amount === 0
          "
          @click="updateLanguageSelections(language)"
        >
          <p class="bonus-item-label">{{ language }}</p>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "BonusSelections",
  props: {
    racialData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      availableLanguages: [
        this.$t("languages.abyssal"),
        this.$t("languages.celestial"),
        this.$t("languages.common"),
        this.$t("languages.deep_speech"),
        this.$t("languages.draconic"),
        this.$t("languages.dwarvish"),
        this.$t("languages.elvish"),
        this.$t("languages.giant"),
        this.$t("languages.gnomish"),
        this.$t("languages.goblin"),
        this.$t("languages.halfling"),
        this.$t("languages.infernal"),
        this.$t("languages.orc"),
        this.$t("languages.primordial"),
        this.$t("languages.sylvan"),
        this.$t("languages.undercommon"),
      ],
      availableStats: [
        this.$t("stats.charisma"),
        this.$t("stats.constitution"),
        this.$t("stats.dexterity"),
        this.$t("stats.intelligence"),
        this.$t("stats.strength"),
        this.$t("stats.wisdom"),
      ],
      bonuses: {},
    };
  },
  computed: {
    languages() {
      let choices = [];
      if (this.bonuses.languages) {
        if (this.bonuses.languages.choices[0] === "all")
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.languages.choices = this.availableLanguages;
        choices = this.bonuses.languages;
      }
      return choices;
    },
    stats() {
      let choices = [];
      if (this.bonuses.stats) {
        if (this.bonuses.stats.choices[0] === "all")
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.stats.choices = this.availableStats;
        choices = this.bonuses.stats;
      }
      return choices;
    },
  },
  created() {
    this.bonuses = this.racialData.bonuses;
  },
  methods: {
    updateLanguageSelections(language) {
      if (this.bonuses.languages.selected.includes(language)) {
        this.bonuses.languages.selected.splice(
          this.bonuses.languages.selected.indexOf(language),
          1
        );
        this.bonuses.languages.amount++;
      } else {
        this.bonuses.languages.selected.push(language);
        this.bonuses.languages.amount--;
      }
    },
    updateStatsSelections(stat) {
      if (this.bonuses.stats.selected.includes(stat)) {
        this.bonuses.stats.selected.splice(
          this.bonuses.stats.selected.indexOf(stat),
          1
        );
        this.bonuses.stats.amount++;
      } else {
        this.bonuses.stats.selected.push(stat);
        this.bonuses.stats.amount--;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

.bonus-item-area {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;

  .bonus-item {
    height: 150px;
    width: 150px;
    margin: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: var(--primary-color-transparent);
    border: solid 4px transparent;
    transition-duration: 0.3s;
    cursor: pointer;

    &:disabled {
      background: $disabled;
      color: var(--secondary-text-color);
      cursor: default !important;
      border: solid 4px transparent !important;
      box-shadow: none !important;
    }

    &:hover {
      border: solid 4px var(--secondary-color);
    }

    .bonus-item-label {
      text-align: center;
      font-size: 18px;
    }
  }
  .selected {
    border: solid 4px var(--secondary-color);
  }
}
</style>
