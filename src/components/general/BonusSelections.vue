<template>
  <div class="bonus-selections">
    <h1 class="bonus-header card-header">
      {{ $t("general_labels.select_bonus") }}
    </h1>

    <div class="bonus-section" v-if="stats && stats.choices">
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
          :class="{
            selected: stats.selected[stat.toLowerCase()] > 0,
            disabled:
              !stats.selected[stat.toLowerCase()] &&
              statUpdateCount === stats.amount,
          }"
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
              @click="decreaseStatValue(stat.toLowerCase())"
            >
              <mdicon name="minus" />
            </button>
            <button
              class="icon-button plus-button"
              :title="`${stat} ${$t(
                'character_creation.races.modal.buttons.titles.stat_plus'
              )}`"
              :disabled="statUpdateCount === stats.amount"
              @click="increaseStatValue(stat.toLowerCase())"
            >
              <mdicon name="plus" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="bonus-section" v-if="skills && skills.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ skills.amount - skillUpdateCount }}
        {{
          skills.amount === 1
            ? $t("general_labels.skill")
            : $t("general_labels.skills")
        }}
      </h1>
      <div class="bonus-item-area" :key="updateSkills">
        <div
          class="bonus-item-counter card"
          :class="{
            selected: skills.selected[skill.toLowerCase()] > 0,
            disabled:
              !skills.selected[skill.toLowerCase()] &&
              skillUpdateCount === skills.amount,
          }"
          v-for="(skill, index) in skills.choices"
          :key="`skill-bonus-${index}`"
        >
          <p class="bonus-item-label">{{ skill }}</p>
          <p
            class="bonus-item-value"
            :key="skills.selected[skill.toLowerCase()]"
          >
            {{ skills.selected[skill.toLowerCase()] || 0 }}
          </p>
          <div class="counter-area">
            <button
              class="icon-button minus-button"
              :title="`${skill} ${$t(
                'character_creation.races.modal.buttons.titles.skill_minus'
              )}`"
              :disabled="!skills.selected[skill.toLowerCase()]"
              @click="decreaseSkillValue(skill.toLowerCase())"
            >
              <mdicon name="minus" />
            </button>
            <button
              class="icon-button plus-button"
              :title="`${skills} ${$t(
                'character_creation.races.modal.buttons.titles.skill_plus'
              )}`"
              :disabled="skillUpdateCount === skills.amount"
              @click="increaseSkillValue(skill.toLowerCase())"
            >
              <mdicon name="plus" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="bonus-section" v-if="proficiencies && proficiencies.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ proficiencies.amount }}
        {{
          proficiencies.amount === 1
            ? $t("general_labels.proficiency")
            : $t("general_labels.proficiencies")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          class="bonus-item card"
          :class="{
            selected: bonuses.proficiencies.selected.includes(proficiency),
          }"
          v-for="(proficiency, index) in proficiencies.choices"
          :key="`proficiency-bonus-${index}`"
          :title="`${proficiency} ${$t(
            'character_creation.races.modal.buttons.titles.proficiency_bonus'
          )}`"
          :disabled="
            !bonuses.proficiencies.selected.includes(proficiency) &&
            bonuses.proficiencies.amount === 0
          "
          @click="updateProficiencySelections(proficiency)"
        >
          <p class="bonus-item-label">{{ proficiency }}</p>
        </button>
      </div>
    </div>

    <div class="bonus-section" v-if="languages && languages.choices">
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

    <div class="bonus-section" v-if="general && general.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ general.amount }}
        {{ general.label }}
      </h1>
      <div class="bonus-item-area">
        <button
          class="general-bonus-item bonus-item card"
          :class="{ selected: bonuses.general.selected.includes(choice) }"
          v-for="(choice, index) in general.choices"
          :key="`general-bonus-${index}`"
          :title="`${choice.title} ${$t(
            'character_creation.races.modal.buttons.titles.general'
          )}`"
          :disabled="
            !bonuses.general.selected.includes(choice) &&
            bonuses.general.amount === 0
          "
          @click="updateGeneralSelections(choice)"
        >
          <ul v-if="general.displayType === 'list'" class="bonus-list">
            <li class="bonus-item-list" v-for="item in choice" :key="item">
              {{ item }}
            </li>
          </ul>
          <span
            v-else-if="general.displayType === 'string'"
            class="bonus-item-label"
          >
            {{ choice }}
          </span>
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
      availableSkills: [
        this.$t("skills.acrobatics"),
        this.$t("skills.animal_handling"),
        this.$t("skills.arcana"),
        this.$t("skills.athletics"),
        this.$t("skills.deception"),
        this.$t("skills.history"),
        this.$t("skills.insight"),
        this.$t("skills.intimidation"),
        this.$t("skills.investigation"),
        this.$t("skills.medicine"),
        this.$t("skills.nature"),
        this.$t("skills.perception"),
        this.$t("skills.performance"),
        this.$t("skills.persuasion"),
        this.$t("skills.religion"),
        this.$t("skills.sleight_of_hand"),
        this.$t("skills.stealth"),
        this.$t("skills.survival"),
      ],
      availableStats: [
        this.$t("stats.charisma"),
        this.$t("stats.constitution"),
        this.$t("stats.dexterity"),
        this.$t("stats.intelligence"),
        this.$t("stats.strength"),
        this.$t("stats.wisdom"),
      ],
      availableWeaponProficiencies: [
        this.$t("proficiencies.battleaxe"),
        this.$t("proficiencies.blowgun"),
        this.$t("proficiencies.club"),
        this.$t("proficiencies.dagger"),
        this.$t("proficiencies.dart"),
        this.$t("proficiencies.flail"),
        this.$t("proficiencies.glaive"),
        this.$t("proficiencies.greataxe"),
        this.$t("proficiencies.greatclub"),
        this.$t("proficiencies.greatsword"),
        this.$t("proficiencies.halberd"),
        this.$t("proficiencies.handaxe"),
        this.$t("proficiencies.hand_crossbow"),
        this.$t("proficiencies.heavy_crossbow"),
        this.$t("proficiencies.javelin"),
        this.$t("proficiencies.lance"),
        this.$t("proficiencies.light_crossbow"),
        this.$t("proficiencies.light_hammer"),
        this.$t("proficiencies.longbow"),
        this.$t("proficiencies.longsword"),
        this.$t("proficiencies.mace"),
        this.$t("proficiencies.maul"),
        this.$t("proficiencies.morningstar"),
        this.$t("proficiencies.net"),
        this.$t("proficiencies.pike"),
        this.$t("proficiencies.quarterstaff"),
        this.$t("proficiencies.rapier"),
        this.$t("proficiencies.scimitar"),
        this.$t("proficiencies.shortbow"),
        this.$t("proficiencies.shortsword"),
        this.$t("proficiencies.sickle"),
        this.$t("proficiencies.sling"),
        this.$t("proficiencies.spear"),
        this.$t("proficiencies.trident"),
        this.$t("proficiencies.warhammer"),
        this.$t("proficiencies.war_pick"),
        this.$t("proficiencies.whip"),
      ],
      bonuses: {},
      skillUpdateCount: 0,
      statUpdateCount: 0,
      updateSkills: false,
      updateStats: false,
    };
  },
  computed: {
    general() {
      return this.bonuses.general;
    },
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
    proficiencies() {
      let choices = [];
      if (this.bonuses.proficiencies) {
        if (this.bonuses.proficiencies.choices[0] === "all weapons") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.proficiencies.choices =
            this.availableWeaponProficiencies;
        }
        choices = this.bonuses.proficiencies;
      }
      return choices;
    },
    skills() {
      let choices = [];
      if (this.bonuses.skills) {
        if (this.bonuses.skills.choices[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.skills.choices = this.availableSkills;
        }
        choices = this.bonuses.skills;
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
    this.checkIsValid();
    this.bonuses = this.racialData.bonuses;

    if (
      this.skills.selected &&
      Object.values(this.skills.selected).length > 0
    ) {
      let count = 0;
      Object.values(this.skills.selected).forEach((skill) => {
        count += skill;
      });
      this.skillUpdateCount = count;
    }

    if (this.stats.selected && Object.values(this.stats.selected).length > 0) {
      let count = 0;
      Object.values(this.stats.selected).forEach((stat) => {
        count += stat;
      });
      this.statUpdateCount = count;
    }

    this.checkIsValid();
  },
  methods: {
    checkIsValid() {
      let skillsAreValid = false;
      let statsAreValid = false;
      let proficienciesAreValid = false;
      let languagesAreValid = false;
      let generalSelectionsAreValid = false;

      if (this.skills && Object.entries(this.skills).length > 0) {
        if (this.skills.amount === this.skillUpdateCount) skillsAreValid = true;
      } else skillsAreValid = true;

      if (this.stats && Object.entries(this.stats).length > 0) {
        if (this.stats.amount === this.statUpdateCount) statsAreValid = true;
      } else statsAreValid = true;

      if (this.proficiencies && Object.entries(this.proficiencies).length > 0) {
        if (this.proficiencies.amount === 0) proficienciesAreValid = true;
      } else proficienciesAreValid = true;

      if (this.languages && Object.entries(this.languages).length > 0) {
        if (this.languages.amount === 0) languagesAreValid = true;
      } else languagesAreValid = true;

      if (this.general && Object.entries(this.general).length > 0) {
        if (this.general.amount === 0) generalSelectionsAreValid = true;
      } else generalSelectionsAreValid = true;

      this.$emit(
        "allBonusesSelected",
        skillsAreValid &&
          statsAreValid &&
          proficienciesAreValid &&
          languagesAreValid &&
          generalSelectionsAreValid
      );
    },
    decreaseSkillValue(skill) {
      if (!this.skills.selected[skill]) this.skills.selected[skill] = 0;
      this.skills.selected[skill]--;
      this.skillUpdateCount--;
      this.updateSkills = !this.updateSkills;
      this.checkIsValid();
    },
    increaseSkillValue(skill) {
      if (!this.skills.selected[skill]) this.skills.selected[skill] = 0;
      this.skills.selected[skill]++;
      this.skillUpdateCount++;
      this.updateSkills = !this.updateSkills;
      this.checkIsValid();
    },
    decreaseStatValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]--;
      this.statUpdateCount--;
      this.updateStats = !this.updateStats;
      this.checkIsValid();
    },
    increaseStatValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]++;
      this.statUpdateCount++;
      this.updateStats = !this.updateStats;
      this.checkIsValid();
    },
    updateGeneralSelections(item) {
      if (this.bonuses.general.selected.includes(item)) {
        this.bonuses.general.selected.splice(
          this.bonuses.general.selected.indexOf(item),
          1
        );
        this.bonuses.general.amount++;
      } else {
        this.bonuses.general.selected.push(item);
        this.bonuses.general.amount--;
      }
      this.checkIsValid();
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
      this.checkIsValid();
    },
    updateProficiencySelections(proficiency) {
      if (this.bonuses.proficiencies.selected.includes(proficiency)) {
        this.bonuses.proficiencies.selected.splice(
          this.bonuses.proficiencies.selected.indexOf(proficiency),
          1
        );
        this.bonuses.proficiencies.amount++;
      } else {
        this.bonuses.proficiencies.selected.push(proficiency);
        this.bonuses.proficiencies.amount--;
      }
      this.checkIsValid();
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
    border: solid 4px transparent;
    background: var(--primary-color-transparent);

    .bonus-item-label {
      text-align: center;
      font-size: 18px;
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
  .bonus-item-counter.selected {
    border: solid 4px var(--secondary-color);
  }
  .bonus-item-counter.disabled {
    background: $disabled;
    color: var(--secondary-text-color);
    box-shadow: none !important;

    .minus-button,
    .plus-button {
      color: black;
    }
  }

  .general-bonus-item {
    height: 200px;
    width: 200px;

    .bonus-list {
      padding-left: 16px;
      text-align: left;
    }
    .bonus-item-list {
      font-size: 18px;
      font-weight: normal;
    }
  }
}
</style>
