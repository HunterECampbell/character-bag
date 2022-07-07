<template>
  <section
    v-if="racialData.racialTraits"
    class="racial-traits-area"
  >
    <div
      v-if="racialData.description"
      class="racial-description-area"
    >
      <p
        v-for="(descriptionValue, descriptionIndex) in racialData.description"
        :key="`description-value-${descriptionIndex}`"
        class="racial-description"
      >
        {{ descriptionValue }}
      </p>

      <ul
        v-if="racialData.descriptionList"
        class="racial-description-list"
      >
        <li
          v-for="(descriptionListValue, index) in racialData.descriptionList"
          :key="`description-list-value-${index}`"
          class="racial-description-list-value"
          :class="{
            'racial-description-list-empty-value': !descriptionListValue,
          }"
        >
          {{ !descriptionListValue.values ? descriptionListValue : "" }}
          <span v-if="descriptionListValue.values">
            <b v-if="descriptionListValue.bold">{{ value.bold }}</b>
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
        v-for="(descriptionAfterValue, index) in racialData.descriptionAfter"
        :key="`description-value-after-${index}`"
        class="racial-description"
      >
        {{ descriptionAfterValue }}
      </p>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">
        {{ $t("general_labels.size") }}
      </p>
      <p class="racial-trait-value-number-string">
        {{ racialData.racialTraits.size }}
      </p>
    </div>

    <div
      v-for="(stat, index) in stats"
      :key="`stats-${index}`"
      class="racial-trait card"
    >
      <p class="racial-trait-title">
        {{ $t(`stats.${stat[0]}`) }}
      </p>
      <p class="racial-trait-value-number">
        {{ stat[1] > 0 ? "+" : "" }}{{ stat[1] }}
      </p>
    </div>

    <div
      v-for="(skill, index) in skills"
      :key="`skills-${index}`"
      class="racial-trait card"
    >
      <p class="racial-trait-title">
        {{ $t(`skills.${skill[0]}`) }}
      </p>
      <p class="racial-trait-value-number">
        +{{ skill[1] }}
      </p>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">
        {{ $t("general_labels.speed") }}
      </p>
      <p class="racial-trait-value-number-string">
        {{ racialData.racialTraits.speed }}
      </p>
    </div>

    <div
      v-for="(item, index) in generalTraits"
      :key="`general-items-${index}`"
      class="racial-trait card"
    >
      <p class="racial-trait-title">
        {{ item[1].title }}
      </p>
      <p
        class="racial-trait-value-number-string"
        :class="{ 'racial-trait-value-text': item[1].description }"
      >
        {{ item[1].value }}
      </p>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">
        {{ $t("general_labels.proficiencies") }}
      </p>
      <div v-if="proficiencies.length > 0">
        <li
          v-for="(proficiency, index) in proficiencies"
          :key="`proficiency-${index}`"
          class="racial-trait-value-list"
        >
          {{ proficiency }}
        </li>
      </div>
      <li
        v-else
        class="racial-trait-value-list"
      >
        {{ $t("general_labels.na") }}
      </li>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">
        {{ $t("general_labels.advantages") }}
      </p>
      <div v-if="advantages.length > 0">
        <li
          v-for="(advantage, index) in advantages"
          :key="`advantages-${index}`"
          class="racial-trait-value-list"
        >
          {{ advantage }}
        </li>
      </div>
      <li
        v-else
        class="racial-trait-value-list"
      >
        {{ $t("general_labels.na") }}
      </li>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title-smaller">
        {{ $t("general_labels.disadvantages") }}
      </p>
      <div v-if="disadvantages.length > 0">
        <li
          v-for="(disadvantage, index) in disadvantages"
          :key="`disadvantages-${index}`"
          class="racial-trait-value-list"
        >
          {{ disadvantage }}
        </li>
      </div>
      <li
        v-else
        class="racial-trait-value-list"
      >
        {{ $t("general_labels.na") }}
      </li>
    </div>

    <div class="racial-trait card">
      <p class="racial-trait-title">
        {{ $t("general_labels.resistances") }}
      </p>
      <div v-if="resistances.length > 0">
        <li
          v-for="(resistance, index) in resistances"
          :key="`resistances-${index}`"
          class="racial-trait-value-list"
        >
          {{ resistance }}
        </li>
      </div>
      <li
        v-else
        class="racial-trait-value-list"
      >
        {{ $t("general_labels.na") }}
      </li>
    </div>

    <div
      v-if="languages.length > 0"
      class="racial-trait card"
    >
      <p class="racial-trait-title">
        {{ $t("general_labels.languages") }}
      </p>
      <li
        v-for="(language, index) in languages"
        :key="`language-${index}`"
        class="racial-trait-value-list"
      >
        {{ language }}
      </li>
    </div>

    <div
      v-if="spells.length > 0"
      class="racial-trait card"
    >
      <p class="racial-trait-title">
        {{ $t("general_labels.spells") }}
      </p>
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
export default {
  name: "RacialTraits",
  props: {
    racialData: {
      type: Object,
      required: true,
    },
  },
  computed: {
    advantages() {
      return this.racialData.racialTraits.advantages ?? [];
    },
    disadvantages() {
      return this.racialData.racialTraits.disadvantages ?? [];
    },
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
};
</script>

<style lang="scss" scoped>
.racial-traits-area {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;

  .racial-description-area {
    height: 250px;
    background: var(--primary-color);
    border: solid 3px var(--primary-text-color);
    border-radius: 8px;
    margin: 16px 32px;
    padding: 0 16px;
    width: inherit;
    overflow: auto;

    .racial-description {
      font-size: 20px;
      color: var(--primary-text-color);
      white-space: pre-line;
    }

    .racial-description-list {
      font-size: 20px;
      color: var(--primary-text-color);
      margin-top: -12px;

      .racial-description-list-value {
        margin-bottom: 8px;
        clear: both;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }

  .racial-trait {
    display: flex;
    flex-direction: column;
    text-align: center;
    background: var(--primary-color-transparent);
    height: 175px;
    width: 175px;
    margin: 12px;

    .racial-trait-title {
      font-size: 28px;
      margin-top: 0;
      margin-bottom: 4px;
    }
    .racial-trait-title-smaller {
      font-size: 24px;
      margin-top: 0;
      margin-bottom: 4px;
    }

    .racial-trait-value-number {
      font-size: 48px;
      margin: auto;
    }
    .racial-trait-value-number-string {
      font-size: 36px;
      margin: auto;
    }
    .racial-trait-value-list {
      font-size: 20px;
      text-align: left;
    }
    .racial-trait-value-text {
      font-size: 19px;
      margin: auto;
      padding: 8px 0;
    }
  }
}
</style>
