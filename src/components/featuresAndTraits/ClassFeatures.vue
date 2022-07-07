<template>
  <section
    v-if="classData.id !== 'custom'"
    class="class-features-area"
  >
    <div
      v-if="classData.description"
      class="class-description-area"
    >
      <p
        v-for="(value, descriptionIndex) in classData.description"
        :key="`description-value-${descriptionIndex}`"
        class="class-description"
      >
        {{ value }}
      </p>

      <ul
        v-if="classData.descriptionList"
        class="class-description-list"
      >
        <li
          v-for="(value, descriptionListIndex) in classData.descriptionList"
          :key="`description-list-value-${descriptionListIndex}`"
          class="class-description-list-value"
          :class="{ 'class-description-list-empty-value': !value }"
        >
          {{ !value.values ? value : "" }}
          <span v-if="value.values">
            <b v-if="value.bold">{{ value.bold }}</b>
            <span
              v-for="(item, valueIndex) in value.values"
              :key="`sub-value-${valueIndex}`"
            >
              <span>{{ item }}</span>
            </span>
          </span>
        </li>
      </ul>

      <p
        v-for="(value, descriptionAfterIndex) in classData.descriptionAfter"
        :key="`description-value-after-${descriptionAfterIndex}`"
        class="class-description"
      >
        {{ value }}
      </p>
    </div>

    <div
      id="hp-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("character_creation.classes.subtitles.hit_points") }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-if="
            classData.classFeatures &&
              classData.classFeatures.hitDice &&
              classData.classFeatures.hitDice.description
          "
          class="class-feature card"
        >
          <p class="class-feature-title">
            {{ $t("general_labels.hit_dice") }}
          </p>
          <p
            class="class-feature-value-number-string"
            :class="{
              'class-feature-description':
                classData.classFeatures.hitDice.description,
            }"
          >
            {{ classData.classFeatures.hitDice.description }}
          </p>
        </div>

        <div
          v-if="
            classData.classFeatures &&
              classData.classFeatures.hitPointsAtFirstLevel &&
              classData.classFeatures.hitPointsAtFirstLevel.description
          "
          class="class-feature card"
        >
          <p class="class-feature-title">
            {{ $t("general_labels.hp_at_first_level") }}
          </p>
          <p
            class="class-feature-value-number-string"
            :class="{
              'class-feature-description':
                classData.classFeatures.hitPointsAtFirstLevel.description,
            }"
          >
            {{ classData.classFeatures.hitPointsAtFirstLevel.description }}
          </p>
        </div>

        <div
          v-if="
            classData.classFeatures &&
              classData.classFeatures.hitPointsAtHigherLevels &&
              classData.classFeatures.hitPointsAtHigherLevels.description
          "
          class="class-feature card"
        >
          <p class="class-feature-title">
            {{ $t("general_labels.hp_at_higher_levels") }}
          </p>
          <p
            class="class-feature-value-number-string"
            :class="{
              'class-feature-description':
                classData.classFeatures.hitPointsAtHigherLevels.description,
            }"
          >
            {{ classData.classFeatures.hitPointsAtHigherLevels.description }}
          </p>
        </div>
      </section>
    </div>

    <div
      v-if="languages.length > 0"
      id="languages-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("character_creation.classes.subtitles.languages") }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-for="(language, languagesIndex) in languages"
          :key="`language-${languagesIndex}`"
          class="class-feature small-feature card"
        >
          <p class="class-feature-single-value">
            {{ language }}
          </p>
        </div>
      </section>
    </div>

    <div
      v-if="
        classData.classFeatures &&
          classData.classFeatures.levels &&
          classData.classFeatures.levels.level1 &&
          classData.classFeatures.levels.level1.proficiencyBonus
      "
      id="proficiency-bonus-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("character_creation.classes.subtitles.proficiency_bonus") }}
      </h2>

      <section class="class-features-subarea">
        <div class="class-feature card">
          <p class="class-feature-value-number">
            +{{ classData.classFeatures.levels.level1.proficiencyBonus }}
          </p>
        </div>
      </section>
    </div>

    <div
      v-if="savingThrowProficiencies.length > 0"
      id="saving-throw-proficiencies-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("general_labels.stat_proficiencies") }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-for="(
            item, savingThrowProficienciesIndex
          ) in savingThrowProficiencies"
          :key="`armor-proficiency-${savingThrowProficienciesIndex}`"
          class="class-feature small-feature card"
        >
          <p class="class-feature-single-value">
            {{ item }}
          </p>
        </div>
      </section>
    </div>

    <div
      v-if="armorProficiencies.length > 0"
      id="armor-proficiencies-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("character_creation.classes.subtitles.armor_proficiencies") }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-for="(item, armorProficienciesIndex) in armorProficiencies"
          :key="`armor-proficiency-${armorProficienciesIndex}`"
          class="class-feature small-feature card"
        >
          <p class="class-feature-single-value">
            {{ item }}
          </p>
        </div>
      </section>
    </div>

    <div
      v-if="weaponProficiencies.length > 0"
      id="weapon-proficiencies-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("character_creation.classes.subtitles.weapon_proficiencies") }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-for="(item, weaponProficienciesIndex) in weaponProficiencies"
          :key="`weapon-proficiency-${weaponProficienciesIndex}`"
          class="class-feature small-feature card"
        >
          <p class="class-feature-single-value">
            {{ item }}
          </p>
        </div>
      </section>
    </div>

    <div
      v-if="toolProficiencies.length > 0"
      id="tool-proficiencies-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("character_creation.classes.subtitles.tool_proficiencies") }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-for="(item, toolProficienciesIndex) in toolProficiencies"
          :key="`tool-proficiency-${toolProficienciesIndex}`"
          class="class-feature small-feature card"
        >
          <p class="class-feature-single-value">
            {{ item }}
          </p>
        </div>
      </section>
    </div>

    <div
      v-if="equipment.length > 0"
      id="equipment-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t("character_creation.classes.subtitles.starting_equipment") }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-for="(item, equipmentIndex) in equipment"
          :key="`weapon-proficiency-${equipmentIndex}`"
          class="class-feature small-feature card"
          :class="{ 'pack-item': item.pack }"
        >
          <div v-if="item.pack">
            <p class="class-feature-title">
              {{ $t(`packs.${item.pack}.title`) }}
            </p>
            <div class="pack-items-list">
              <ul>
                <li
                  v-for="(packItem, packIndex) in packs[item.pack]"
                  :key="`pack-item-${packIndex}`"
                >
                  {{ packItem }}
                </li>
              </ul>
            </div>
          </div>
          <p
            v-else
            class="class-feature-single-value"
          >
            {{ item }}
          </p>
        </div>
      </section>
    </div>
  </section>
</template>

<script>
export default {
  name: "ClassFeatures",
  props: {
    classData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      availableMartialWeapons: [
        this.$t("proficiencies.battleaxes"),
        this.$t("proficiencies.flails"),
        this.$t("proficiencies.glaives"),
        this.$t("proficiencies.greataxes"),
        this.$t("proficiencies.greatswords"),
        this.$t("proficiencies.halberds"),
        this.$t("proficiencies.lances"),
        this.$t("proficiencies.longswords"),
        this.$t("proficiencies.mauls"),
        this.$t("proficiencies.morningstars"),
        this.$t("proficiencies.pikes"),
        this.$t("proficiencies.rapiers"),
        this.$t("proficiencies.scimitars"),
        this.$t("proficiencies.shortswords"),
        this.$t("proficiencies.tridents"),
        this.$t("proficiencies.war_picks"),
        this.$t("proficiencies.warhammers"),
        this.$t("proficiencies.whips"),
      ],
      availableSimpleWeapons: [
        this.$t("proficiencies.clubs"),
        this.$t("proficiencies.daggers"),
        this.$t("proficiencies.greatclubs"),
        this.$t("proficiencies.handaxes"),
        this.$t("proficiencies.javelins"),
        this.$t("proficiencies.light_hammers"),
        this.$t("proficiencies.maces"),
        this.$t("proficiencies.quarterstaffs"),
        this.$t("proficiencies.sickles"),
        this.$t("proficiencies.spears"),
      ],
      musicalInstruments: {},
      packs: {
        explorers_pack: [
          this.$t("packs.explorers_pack.backpack"),
          this.$t("packs.explorers_pack.bedroll"),
          this.$t("packs.explorers_pack.mess_kit"),
          this.$t("packs.explorers_pack.tinderbox"),
          this.$t("packs.explorers_pack.torches"),
          this.$t("packs.explorers_pack.rations"),
          this.$t("packs.explorers_pack.waterskin"),
          this.$t("packs.explorers_pack.hempen_rope"),
        ],
      },
    };
  },
  computed: {
    armorProficiencies() {
      return this.classData?.classFeatures?.armor ?? [];
    },
    equipment() {
      return this.classData?.classFeatures?.equipment ?? [];
    },
    languages() {
      return this.classData?.classFeatures?.languages ?? [];
    },
    savingThrowProficiencies() {
      return this.classData?.classFeatures?.savingThrows ?? [];
    },
    toolProficiencies() {
      return this.classData?.classFeatures?.tools ?? [];
    },
    weaponProficiencies() {
      let weapons = [];

      if (this.classData?.classFeatures?.weapons) {
        this.classData?.classFeatures?.weapons?.forEach((weapon) => {
          if (weapon === "martial_weapons")
            weapons.push(...this.availableMartialWeapons);
          else if (weapon === "simple_weapons")
            weapons.push(...this.availableSimpleWeapons);
          else weapons.push(weapon);
        });
        weapons = weapons.sort();
      }

      return weapons;
    },
  },
};
</script>

<style lang="scss" scoped>
.class-features-area {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: -24px;

  .class-description-area {
    height: 250px;
    background: var(--primary-color);
    border: solid 3px var(--primary-text-color);
    border-radius: 8px;
    margin: 16px 32px;
    padding: 0 16px;
    width: inherit;
    overflow: auto;

    .class-description {
      font-size: 20px;
      color: var(--primary-text-color);
      white-space: pre-line;
    }

    .class-description-list {
      font-size: 20px;
      color: var(--primary-text-color);
      margin-top: -12px;

      .class-description-list-value {
        margin-bottom: 8px;
        clear: both;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }

  .class-features-subarea {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    flex-wrap: wrap;
    margin-bottom: 24px;
  }

  .class-feature {
    display: flex;
    flex-direction: column;
    text-align: center;
    background: var(--primary-color-transparent);
    height: 175px;
    width: 175px;
    margin: 12px;

    .class-feature-title {
      font-size: 28px;
      margin-top: 0;
      margin-bottom: 4px;
    }

    .class-feature-description {
      font-size: 24px !important;
    }
    .class-feature-single-value {
      font-size: 24px;
      margin: auto;
    }
    .class-feature-value-number {
      font-size: 48px;
      margin: auto;
    }
    .class-feature-value-number-string {
      font-size: 36px;
      margin: auto;
    }
  }
  .small-feature {
    height: 125px;
    width: 125px;
  }
  .pack-item {
    height: 250px !important;
    width: 200px !important;
    position: relative;

    .pack-items-list {
      overflow: auto;
      max-height: 70%;
      margin-top: 16px;

      ul {
        margin: 0;
        padding-left: 24px;
        padding-right: 8px;

        li {
          text-align: left;
          font-size: 20px;
        }
      }
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(white, 0.7);
    }
  }
}
</style>
