<template>
  <div class="bonus-selections">
    <div v-if="classData.id === 'custom'" class="input-area">
      <label for="custom-class-input">{{
        $t("character_creation.classes.modal.inputs.class")
      }}</label>
      <input
        id="custom-class-input"
        v-model="classData.name"
        @input="checkIsValid"
      />
    </div>

    <h1 class="bonus-header card-header">
      {{ $t("general_labels.select_bonus") }}
    </h1>

    <div class="bonus-section" v-if="skills && skills.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ skills.amount }}
        {{
          skills.amount === 1
            ? $t("general_labels.skill")
            : $t("general_labels.skills")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          :id="`skill-bonus-${index}`"
          class="bonus-item card"
          :class="{ selected: bonuses.skills.selected.includes(skill) }"
          v-for="(skill, index) in skills.choices"
          :key="`skill-bonus-${index}`"
          :title="`${skill} ${$t(
            'character_creation.classes.modal.buttons.titles.size_bonus'
          )}`"
          :disabled="
            !bonuses.skills.selected.includes(skill) &&
            bonuses.skills.amount === 0
          "
          @click="updateSkillSelections(skill)"
        >
          <p class="bonus-item-label">{{ skill }}</p>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "BonusSelections",
  props: {
    classData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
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
    };
  },
  computed: {
    bonuses() {
      return this.classData.bonuses;
    },
    skills() {
      let choices = [];
      if (this.bonuses?.skills) {
        if (this.bonuses.skills?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.skills.choices = this.availableSkills;
        }
        choices = this.bonuses.skills;
      }
      return choices;
    },
  },
  created() {
    this.checkIsValid();
  },
  methods: {
    checkIsValid() {
      let skillsAreValid = false;
      // let customClassNameIsValid =
      //   this.classData.id === "custom" && this.classData.name.length > 0;

      if (this.skills && Object.entries(this.skills).length > 0) {
        if (this.skills.amount === 0) skillsAreValid = true;
      } else skillsAreValid = true;

      this.$emit("allBonusesSelected", skillsAreValid);
    },
    updateSkillSelections(skill) {
      if (this.bonuses.skills.selected.includes(skill)) {
        this.bonuses.skills.selected.splice(
          this.bonuses.skills.selected.indexOf(skill),
          1
        );
        this.bonuses.skills.amount++;
      } else {
        this.bonuses.skills.selected.push(skill);
        this.bonuses.skills.amount--;
      }
      this.checkIsValid();
    },
  },
};
</script>

<style lang="scss" scoped>
.input-area {
  width: 90%;
  padding: 0 32px;
}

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

    .bonus-item-label-large {
      text-align: center;
      font-size: 24px;
      margin: 0;
    }
  }
  .selected {
    border: solid 4px var(--secondary-color);
  }
}

@media (max-width: $phone) {
  .input-area {
    width: 70%;
    padding: 0 16px;
  }
}
</style>
