<template>
  <section v-if="classData.id !== 'custom'" class="class-features-area">
    <DescriptionArea
      :description="classData.description"
      :descriptionList="classData.descriptionList"
      :descriptionAfter="classData.descriptionAfter"
    />

    <div id="hp-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.hit_points') }}
      </h2>

      <section class="class-features-subarea">
        <GeneralDisplay
          :label="$t('general_labels.hit_dice')"
          :message="classData.classFeatures.hitDice.description"
          messageSmall
        />

        <GeneralDisplay
          :label="$t('general_labels.hp_at_first_level')"
          :message="classData.classFeatures.hitPointsAtFirstLevel.description"
          messageSmall
        />

        <GeneralDisplay
          :label="$t('general_labels.hp_at_higher_levels')"
          :message="classData.classFeatures.hitPointsAtHigherLevels.description"
          messageSmall
        />
      </section>
    </div>

    <div id="proficiency-bonus-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.proficiency_bonus') }}
      </h2>

      <section class="class-features-subarea">
        <GeneralDisplay
          :message="`+${classData.classFeatures.levels.level1.proficiencyBonus}`"
          messageLarge
        />
      </section>
    </div>

    <div v-if="languages.length > 0" id="languages-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.languages') }}
      </h2>

      <section class="class-features-subarea">
        <LanguageDisplay
          v-for="(language, languagesIndex) in languages"
          :key="`language-${languagesIndex}`"
          :language="language"
        />
      </section>
    </div>

    <div
      v-if="savingThrowProficiencies.length > 0"
      id="saving-throw-proficiencies-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t('general_labels.stat_proficiencies') }}
      </h2>

      <section class="class-features-subarea">
        <GeneralDisplay
          v-for="(item, savingThrowProficienciesIndex) in savingThrowProficiencies"
          :key="`armor-proficiency-${savingThrowProficienciesIndex}`"
          :label="$t(`stats.${item}`)"
          small
        />
      </section>
    </div>

    <div v-if="armorProficiencies.length > 0" id="armor-proficiencies-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.armor_proficiencies') }}
      </h2>

      <section class="class-features-subarea">
        <GeneralDisplay
          v-for="(item, armorProficienciesIndex) in armorProficiencies"
          :key="`armor-proficiency-${armorProficienciesIndex}`"
          :label="item"
          small
        />
      </section>
    </div>

    <div
      v-if="weaponProficiencies.length > 0"
      id="weapon-proficiencies-area"
      class="feature-section"
    >
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.weapon_proficiencies') }}
      </h2>

      <section class="class-features-subarea">
        <GeneralDisplay
          v-for="(item, weaponProficienciesIndex) in weaponProficiencies"
          :key="`weapon-proficiency-${weaponProficienciesIndex}`"
          :label="item"
          small
        />
      </section>
    </div>

    <div v-if="toolProficiencies.length > 0" id="tool-proficiencies-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.tool_proficiencies') }}
      </h2>

      <section class="class-features-subarea">
        <GeneralDisplay
          v-for="(item, toolProficienciesIndex) in toolProficiencies"
          :key="`tool-proficiency-${toolProficienciesIndex}`"
          :label="item"
          small
        />
      </section>
    </div>

    <div v-if="equipment.length > 0" id="equipment-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.starting_equipment') }}
      </h2>

      <section class="class-features-subarea">
        <div
          v-for="(item, equipmentIndex) in equipment"
          :key="`weapon-proficiency-${equipmentIndex}`"
        >
          <PackDisplay v-if="item.pack" :label="$t(`packs.${item.pack}.title`)" :pack="item.pack" />
          <GeneralDisplay v-else :label="item" small />
        </div>
      </section>
    </div>
  </section>
</template>

<script>
import DescriptionArea from '@/components/general/DescriptionArea.vue';
import GeneralDisplay from '@/components/general/GeneralDisplay.vue';
import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
import PackDisplay from '@/components/general/PackDisplay.vue';

export default {
  name: 'ClassFeatures',
  components: {
    DescriptionArea,
    GeneralDisplay,
    LanguageDisplay,
    PackDisplay,
  },
  props: {
    classData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      availableMartialWeapons: [
        this.$t('proficiencies.battleaxes'),
        this.$t('proficiencies.flails'),
        this.$t('proficiencies.glaives'),
        this.$t('proficiencies.greataxes'),
        this.$t('proficiencies.greatswords'),
        this.$t('proficiencies.halberds'),
        this.$t('proficiencies.lances'),
        this.$t('proficiencies.longswords'),
        this.$t('proficiencies.mauls'),
        this.$t('proficiencies.morningstars'),
        this.$t('proficiencies.pikes'),
        this.$t('proficiencies.rapiers'),
        this.$t('proficiencies.scimitars'),
        this.$t('proficiencies.shortswords'),
        this.$t('proficiencies.tridents'),
        this.$t('proficiencies.war_picks'),
        this.$t('proficiencies.warhammers'),
        this.$t('proficiencies.whips'),
      ],
      availableSimpleWeapons: [
        this.$t('proficiencies.clubs'),
        this.$t('proficiencies.daggers'),
        this.$t('proficiencies.greatclubs'),
        this.$t('proficiencies.handaxes'),
        this.$t('proficiencies.javelins'),
        this.$t('proficiencies.light_hammers'),
        this.$t('proficiencies.maces'),
        this.$t('proficiencies.quarterstaffs'),
        this.$t('proficiencies.sickles'),
        this.$t('proficiencies.spears'),
      ],
      musicalInstruments: {},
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
          if (weapon === 'martial_weapons') weapons.push(...this.availableMartialWeapons);
          else if (weapon === 'simple_weapons') weapons.push(...this.availableSimpleWeapons);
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

  .class-features-subarea {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    flex-wrap: wrap;
    margin-bottom: 24px;

    div {
      margin: 12px;
    }
  }
}
</style>
