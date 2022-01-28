<template>
  <div class="bonus-selections">
    <h1 class="bonus-header card-header">
      {{ $t("general_labels.select_bonus") }}
    </h1>

    <div class="bonus-section" v-if="stats.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ stats.amount - statUpdateCount }}
        {{
          stats.amount === 1
            ? $t("general_labels.stat")
            : $t("general_labels.stats")
        }}
      </h1>
      <div class="bonus-item-area" :key="updateStats">
        <div
          class="bonus-item-counter card"
          v-for="(stat, index) in stats.choices"
          :key="`stat-bonus-${index}`"
        >
          <p class="bonus-item-label">{{ stat }}</p>
          <p class="bonus-item-value" :key="stats.selected[stat.toLowerCase()]">
            {{ stats.selected[stat.toLowerCase()] || 0 }}
          </p>
          <div class="counter-area">
            <button
              class="icon-button minus-button"
              :title="`${stat} ${$t(
                'character_creation.races.modal.buttons.titles.stat_minus'
              )}`"
              :disabled="!stats.selected[stat.toLowerCase()]"
              @click="decreaseValue(stat.toLowerCase())"
            >
              <mdicon name="minus" />
            </button>
            <button
              class="icon-button plus-button"
              :title="`${stat} ${$t(
                'character_creation.races.modal.buttons.titles.stat_plus'
              )}`"
              :disabled="statUpdateCount === stats.amount"
              @click="increaseValue(stat.toLowerCase())"
            >
              <mdicon name="plus" />
            </button>
          </div>
        </div>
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
      statUpdateCount: 0,
      updateStats: false,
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
        if (this.bonuses.stats.choices[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.stats.choices = this.availableStats;
        }
        choices = this.bonuses.stats;
      }
      return choices;
    },
  },
  created() {
    this.bonuses = this.racialData.bonuses;
  },
  methods: {
    decreaseValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]--;
      this.statUpdateCount--;
      this.updateStats = !this.updateStats;
    },
    increaseValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]++;
      this.statUpdateCount++;
      this.updateStats = !this.updateStats;
    },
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

  .bonus-item-counter {
    height: 150px;
    width: 150px;
    margin: 8px;
    background: var(--primary-color-transparent);

    .bonus-item-label {
      text-align: center;
      font-size: 20px;
      margin: 0;
      font-weight: bold;
    }

    .bonus-item-value {
      text-align: center;
      font-size: 48px;
      margin: 24px 0 8px 0;
    }

    .counter-area {
      display: flex;
      justify-content: space-between;

      .minus-button,
      .plus-button {
        background-color: rgba(255, 255, 255, 0.3) !important;

        &:disabled {
          background: transparent !important;
          cursor: default;

          &:hover {
            background: transparent !important;
          }
        }

        &:hover {
          background-color: rgba(255, 255, 255, 0.5) !important;
        }
      }
    }
  }
}
</style>
