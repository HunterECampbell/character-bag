<template>
  <section
    v-if="classData.id !== 'custom'"
    class="class-features-area"
  >
    <h1 class="class-features-level-title">
      {{ $t("character_creation.classes.subtitles.class_features") }}
    </h1>

    <div class="feature-section">
      <div class="feature-subsection">
        <div class="feature-data-area">
          <div
            v-if="classData.classFeatures.spellcastingAbility"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("general_labels.spellcasting_ability") }}
            </p>
            <p class="feature-data-value-number-string">
              {{ classData.classFeatures.spellcastingAbility }}
            </p>
          </div>

          <div
            v-if="classData.classFeatures.spellSaveDC"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("general_labels.spell_save_dc") }}
            </p>
            <p class="feature-data-description">
              <!-- TODO: Get current level -->
              {{ 8 + classData.classFeatures.levels.level1.proficiencyBonus }} +
              {{ classData.classFeatures.spellSaveDC }}
            </p>
          </div>

          <div
            v-if="classData.classFeatures.spellAttackModifier"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("general_labels.spell_attack_modifier") }}
            </p>
            <p class="feature-data-description">
              <!-- TODO: Get current level -->
              {{ classData.classFeatures.levels.level1.proficiencyBonus }} +
              {{ classData.classFeatures.spellAttackModifier }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div
      v-for="(level, levelIndex, index) in classData.classFeatures.levels"
      :key="`class-level-${index}`"
      class="feature-section"
    >
      <div
        v-for="(feature, featureIndex) in level.features"
        :key="`class-feature-${featureIndex}`"
        class="feature-subsection"
      >
        <h2 class="class-feature-title">
          {{ $t("general_labels.level") }} {{ getLevel(levelIndex) }} -
          {{ feature.name }}
        </h2>

        <div class="feature-data-area">
          <div
            v-if="feature.abilityScore"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("general_labels.bonus") }}
            </p>
            <p class="feature-data-value-number">
              +{{ feature.abilityScore }}
            </p>
          </div>

          <div
            v-if="feature.activationTime"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.activation_time") }}
            </p>
            <p
              class="feature-data-value-number-string"
              :class="{
                'feature-data-description': feature.activationTime.description,
              }"
            >
              {{
                feature.activationTime.description
                  ? feature.activationTime.description
                  : feature.activationTime
              }}
            </p>
          </div>

          <div
            v-if="feature.range"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.range") }}
            </p>
            <p
              class="feature-data-value-number-string"
              :class="{
                'feature-data-description': feature.range.description,
              }"
            >
              {{
                feature.range.description
                  ? feature.range.description
                  : feature.range
              }}
            </p>
          </div>

          <div
            v-if="feature.duration"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.duration") }}
            </p>
            <p
              class="feature-data-value-number-string"
              :class="{
                'feature-data-description': feature.duration.description,
              }"
            >
              {{
                feature.duration.description
                  ? feature.duration.description
                  : feature.duration
              }}
            </p>
          </div>

          <div
            v-if="feature.kiPointsNeeded"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.monk.ki_points_needed") }}
            </p>
            <p
              class="feature-data-value-number"
              :class="{
                'feature-data-description': feature.kiPointsNeeded.description,
              }"
            >
              {{
                feature.kiPointsNeeded.description
                  ? feature.kiPointsNeeded.description
                  : feature.kiPointsNeeded
              }}
            </p>
          </div>

          <div
            v-if="feature.sorceryPointsNeeded"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{
                $t("character_creation.classes.sorcerer.sorcery_points_needed")
              }}
            </p>
            <p
              class="feature-data-value-number"
              :class="{
                'feature-data-description':
                  feature.sorceryPointsNeeded.description,
              }"
            >
              {{
                feature.sorceryPointsNeeded.description
                  ? feature.sorceryPointsNeeded.description
                  : feature.sorceryPointsNeeded
              }}
            </p>
          </div>

          <div
            v-if="feature.damage"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("spells.damage") }}
            </p>
            <p
              class="feature-data-value-number-string"
              :class="{
                'feature-data-description': feature.damage.description,
              }"
            >
              {{
                feature.damage.description
                  ? feature.damage.description
                  : feature.damage
              }}
            </p>
          </div>

          <div
            v-if="feature.uses"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.uses") }}
            </p>
            <p
              class="feature-data-value-number-string"
              :class="{
                'feature-data-description': feature.uses.description,
              }"
            >
              {{
                feature.uses.description
                  ? feature.uses.description
                  : feature.uses
              }}
            </p>
          </div>

          <div
            v-if="feature.armorClass"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.armor_class") }}
            </p>
            <p
              class="feature-data-value-number-string"
              :class="{
                'feature-data-description': feature.armorClass.description,
              }"
            >
              {{
                feature.armorClass.description
                  ? feature.armorClass.description
                  : feature.armorClass
              }}
            </p>
          </div>

          <div
            v-if="feature.bonuses && feature.bonuses.length > 0"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{
                feature.bonuses.length === 1
                  ? $t("character_creation.classes.labels.bonus")
                  : $t("character_creation.classes.labels.bonuses")
              }}
            </p>
            <div
              class="list-area"
              :class="{
                'list-area-single-item': feature.bonuses.length === 1,
              }"
            >
              <li
                v-for="(bonus, bonusesIndex) in feature.bonuses"
                :key="bonusesIndex"
                class="feature-data-value-list"
                :class="{
                  'feature-data-value-list-single-item':
                    feature.bonuses.length === 1,
                }"
              >
                {{ bonus }}
              </li>
            </div>
          </div>

          <div
            v-if="feature.penalties && feature.penalties.length > 0"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.penalties") }}
            </p>
            <div class="list-area">
              <li
                v-for="(penalty, penaltiesIndex) in feature.penalties"
                :key="penaltiesIndex"
                class="feature-data-value-list"
              >
                {{ penalty }}
              </li>
            </div>
          </div>

          <div
            v-if="feature.immunities && feature.immunities.length > 0"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.immunities") }}
            </p>
            <div class="list-area">
              <li
                v-for="(immunity, immunitiesIndex) in feature.immunities"
                :key="immunitiesIndex"
                class="feature-data-value-list"
              >
                {{ immunity }}
              </li>
            </div>
          </div>

          <div
            v-if="feature.advantages && feature.advantages.length > 0"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.advantages") }}
            </p>
            <div class="list-area">
              <li
                v-for="(advantage, advantagesIndex) in feature.advantages"
                :key="advantagesIndex"
                class="feature-data-value-list"
              >
                {{ advantage }}
              </li>
            </div>
          </div>

          <div
            v-if="feature.disadvantages && feature.disadvantages.length > 0"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.disadvantages") }}
            </p>
            <div class="list-area">
              <li
                v-for="(
                  disadvantage, disadvantagesIndex
                ) in feature.disadvantages"
                :key="disadvantagesIndex"
                class="feature-data-value-list"
              >
                {{ disadvantage }}
              </li>
            </div>
          </div>

          <div
            v-if="feature.resistances && feature.resistances.length > 0"
            class="feature-data card"
          >
            <p class="feature-data-title">
              {{ $t("character_creation.classes.labels.resistances") }}
            </p>
            <div class="list-area">
              <li
                v-for="(resistance, resistancesIndex) in feature.resistances"
                :key="resistancesIndex"
                class="feature-data-value-list"
              >
                {{ resistance }}
              </li>
            </div>
          </div>

          <div
            v-if="feature.description"
            class="feature-description-area"
          >
            <p
              v-for="(value, descriptionIndex) in feature.description"
              :key="`description-value-${descriptionIndex}`"
              class="feature-description"
            >
              {{ value }}
            </p>

            <ul
              v-if="feature.descriptionList"
              class="feature-description-list"
            >
              <li
                v-for="(value, descriptionListIndex) in feature.descriptionList"
                :key="`description-list-value-${descriptionListIndex}`"
                class="feature-description-list-value"
                :class="{ 'feature-description-list-empty-value': !value }"
              >
                {{ !value.values ? value : "" }}
                <span v-if="value.values">
                  <b v-if="value.bold">{{ value.bold }}</b>
                  <span
                    v-for="(item, valueIndex) in value.valueIndex"
                    :key="`sub-value-${valueIndex}`"
                  >
                    <span>{{ item }}</span>
                  </span>
                </span>
              </li>
            </ul>

            <p
              v-for="(value, descriptionAfterIndex) in feature.descriptionAfter"
              :key="`description-value-after-${descriptionAfterIndex}`"
              class="feature-description"
            >
              {{ value }}
            </p>
          </div>
        </div>
      </div>

      <div
        v-if="!level.features"
        class="empty-feature-area"
      >
        <h2 class="class-feature-title">
          {{ $t("general_labels.level") }}
          {{ getLevel(levelIndex) }}
        </h2>
        <h2 class="class-feature-subtitle">
          {{ $t("character_creation.classes.labels.no_new_features") }}
        </h2>
      </div>

      <div
        v-if="
          index !== Object.entries(classData.classFeatures.levels).length - 1
        "
        class="divider"
      />
    </div>
  </section>
</template>

<script>
export default {
  name: "ClassLevelFeatures",
  props: {
    classData: {
      type: Object,
      required: true,
    },
  },
  methods: {
    getLevel(level) {
      return level.match(/\d+/g)[0];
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

  .class-features-level-title {
    text-align: center;
    font-size: 48px;
    margin: 24px 0;
  }

  .feature-section {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    width: 100%;

    .feature-subsection {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      width: 100%;
      margin-bottom: 24px;

      .class-feature-title {
        font-size: 36px;
        margin-top: 0;
        margin-bottom: 16px;
      }

      .feature-data-area {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        width: 100%;

        .feature-data {
          display: flex;
          flex-direction: column;
          text-align: center;
          background: var(--primary-color-transparent);
          height: 175px;
          width: 175px;
          margin: 12px;

          .feature-data-title {
            font-size: 28px;
            margin-top: 0;
            margin-bottom: 4px;
          }

          .list-area {
            overflow: auto;
          }
          .list-area-single-item {
            margin: auto;
          }

          .feature-data-description {
            font-size: 24px !important;
          }
          .feature-data-value-number {
            font-size: 48px;
            margin: auto;
          }
          .feature-data-value-number-string {
            font-size: 36px;
            margin: auto;
            overflow: auto;
          }
          .feature-data-value-list {
            font-size: 20px;
            text-align: left;
            padding-right: 4px;
          }
          .feature-data-value-list-single-item {
            font-size: 24px;
            text-align: center;
            list-style-type: none;
            margin: auto;
            padding: 0;
            overflow: auto;
          }
        }
      }

      .feature-description-area {
        height: 250px;
        background: var(--primary-color);
        border: solid 3px var(--primary-text-color);
        border-radius: 8px;
        margin: 16px 32px;
        padding: 0 16px;
        width: 100%;
        overflow: auto;

        .feature-description {
          font-size: 20px;
          color: var(--primary-text-color);
          white-space: pre-line;
        }

        .feature-description-list {
          font-size: 20px;
          color: var(--primary-text-color);
          margin-top: -12px;

          .feature-description-list-value {
            margin-bottom: 8px;
            clear: both;
          }
        }
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(white, 0.7);
      }
    }
  }
}

.empty-feature-area {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  margin-bottom: 16px;

  .class-feature-title {
    font-size: 36px;
    margin-top: 0;
    margin-bottom: 16px;
  }

  .class-feature-subtitle {
    font-size: 28px;
    margin-top: 0;
    margin-bottom: 16px;
  }
}

.divider {
  margin-top: 0;
}
</style>
