<template>
  <section v-if="classData.id !== 'custom'" class="class-features-area">
    <DescriptionDisplay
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
        {{ $t('general_labels.stat_proficiency', 2) }}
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
          <PackDisplay v-if="item.pack" :pack="item.pack" />
          <ArmorDisplay
            v-else-if="item.armorType"
            :armorData="item"
            :proficient="isArmorProficient(item)"
          />
          <WeaponDisplay
            v-else-if="item.weaponType"
            :weaponData="item"
            :proficient="isWeaponProficient(item)"
          />
          <GeneralDisplay v-else :label="item" small />
        </div>
      </section>
    </div>
  </section>
</template>

<script>
import { mapGetters } from 'vuex';
import ArmorDisplay from '@/components/general/ArmorDisplay.vue';
import DescriptionDisplay from '@/components/general/DescriptionDisplay.vue';
import GeneralDisplay from '@/components/general/GeneralDisplay.vue';
import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
import PackDisplay from '@/components/general/PackDisplay.vue';
import WeaponDisplay from '@/components/general/WeaponDisplay.vue';

import armorsJSON from '@/dataJSON/armorsJSON.js';
import weaponsJSON from '@/dataJSON/weaponsJSON.js';

export default {
  name: 'ClassFeatures',
  components: {
    ArmorDisplay,
    DescriptionDisplay,
    GeneralDisplay,
    LanguageDisplay,
    PackDisplay,
    WeaponDisplay,
  },
  props: {
    classData: {
      type: Object,
      required: true,
    },
  },
  computed: {
    ...mapGetters('characterCreation', ['selectedRace']),
    armorProficiencies() {
      return this.classData?.classFeatures?.armor ?? [];
    },
    equipment() {
      let equipmentArray = [];

      this.classData?.classFeatures?.equipment?.forEach((item) => {
        let isArmor = false;
        let isWeapon = false;

        armorsJSON.forEach((armor) => {
          if (armor.name === item) {
            equipmentArray.push(armor);
            isArmor = true;
          }
        });

        if (!isArmor) {
          weaponsJSON.forEach((weapon) => {
            if (weapon.name === item) {
              equipmentArray.push(weapon);
              isWeapon = true;
            }
          });
        }

        if (!isArmor && !isWeapon) equipmentArray.push(item);
      });

      return equipmentArray;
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
        let martialWeapons = [];
        let simpleWeapons = [];
        this.classData?.classFeatures?.weapons?.forEach((weapon) => {
          if (weapon === 'martial_weapons')
            martialWeapons = weaponsJSON
              .filter(
                (w) =>
                  w.weaponType === this.$t('weapons.types.martial_melee') ||
                  w.weaponType === this.$t('weapons.types.martial_ranged'),
              )
              .filter(
                (weapon) => weapon.id !== 'shortsword_right' && weapon.id !== 'shortsword_left',
              )
              .map((w) => w.name);
          else if (weapon === 'simple_weapons')
            simpleWeapons = weaponsJSON
              .filter(
                (w) =>
                  w.weaponType === this.$t('weapons.types.simple_melee') ||
                  w.weaponType === this.$t('weapons.types.simple_ranged'),
              )
              .filter(
                (weapon) =>
                  weapon.id !== '2_daggers' &&
                  weapon.id !== '10_darts' &&
                  weapon.id !== '2_handaxes' &&
                  weapon.id !== 'light_crossbow_20_bolts' &&
                  weapon.id !== '4_javelins' &&
                  weapon.id !== '5_javelins' &&
                  weapon.id !== 'shortbow_20_arrows',
              )
              .map((w) => w.name);
          else weapons.push(weapon);
        });
        weapons = weapons.concat(martialWeapons, simpleWeapons);
        weapons = weapons.sort();
      }

      return weapons;
    },
  },
  methods: {
    isArmorProficient(armor) {
      let isProficient = false;

      this.classData.classFeatures.armor.forEach((arm) => {
        if (armor.armorType === arm) isProficient = true;
      });

      return isProficient;
    },
    isWeaponProficient(weapon) {
      let isProficient = false;

      const weaponTypes = {
        simple_weapons: [
          this.$t('weapons.types.simple_melee'),
          this.$t('weapons.types.simple_ranged'),
        ],
        simple_melee: [this.$t('weapons.types.simple_melee')],
        simple_ranged: [this.$t('weapons.types.simple_ranged')],
        martial_weapons: [
          this.$t('weapons.types.martial_melee'),
          this.$t('weapons.types.martial_ranged'),
        ],
        martial_melee: [this.$t('weapons.types.martial_melee')],
        martial_ranged: [this.$t('weapons.types.martial_ranged')],
      };

      this.classData.classFeatures.weapons.forEach((weap) => {
        if (weaponTypes[weap]) {
          weaponTypes[weap].forEach((weaponType) => {
            if (weapon.weaponType === weaponType) isProficient = true;
          });
        } else {
          if (weapon.name === weap) isProficient = true;
        }
      });

      if (this.selectedRace?.bonuses?.proficiencies?.selected.length) {
        this.selectedRace.bonuses.proficiencies.selected.forEach((raceWeapon) => {
          if (weapon.id === raceWeapon.id) isProficient = true;
        });
      }

      return isProficient;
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

    ::v-deep .weapon-display .scroll-area {
      margin-top: 20%;
    }
  }
}

@media (max-width: $phone) {
  .class-features-area {
    display: block;
    margin: 12px;

    ::v-deep {
      .description-area {
        margin: 0;
      }
    }
  }
}
</style>
