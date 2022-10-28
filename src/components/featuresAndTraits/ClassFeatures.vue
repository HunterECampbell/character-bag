<script lang="ts" setup>
import { computed } from 'vue';
import { useCharacterCreationStore } from '@/stores/characterCreation';
import { useI18n } from 'vue-i18n';

import armorsJSON from '@/dataJSON/armorsJSON';
import weaponsJSON from '@/dataJSON/weaponsJSON';

// import ArmorDisplay from '@/components/general/ArmorDisplay.vue';
// import DescriptionDisplay from '@/components/general/DescriptionDisplay.vue';
// import GeneralDisplay from '@/components/general/GeneralDisplay.vue';
// import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
// import PackDisplay from '@/components/general/PackDisplay.vue';
// import WeaponDisplay from '@/components/general/WeaponDisplay.vue';

import type { Armor, Class, Weapon } from '@/global-types';

export interface Props {
  classData: Class;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const { t } = useI18n();

const characterCreation = useCharacterCreationStore();

const armorProficiencies = computed(() => {
  return componentProps.classData?.classFeatures?.armor || [];
});
const equipment = computed(() => {
  const equipmentArray: (Weapon | Armor | string | { pack: string })[] = [];

  componentProps.classData?.classFeatures?.equipment?.forEach((item: string | { pack: string }) => {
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
});
const languages = computed(() => {
  return componentProps.classData?.classFeatures?.languages || [];
});
const savingThrowProficiencies = computed(() => {
  return componentProps.classData?.classFeatures?.savingThrows || [];
});
const toolProficiencies = computed(() => {
  return componentProps.classData?.classFeatures?.tools || [];
});
const weaponProficiencies = computed(() => {
  let weapons: string[] = [];

  if (componentProps.classData?.classFeatures?.weapons) {
    let martialWeapons: string[] = [];
    let simpleWeapons: string[] = [];
    componentProps.classData?.classFeatures?.weapons?.forEach((weapon) => {
      if (weapon === 'martial_weapons')
        martialWeapons = weaponsJSON
          .filter(
            (w) =>
              w.weaponType === t('weapons.types.martial_melee') ||
              w.weaponType === t('weapons.types.martial_ranged'),
          )
          .filter((weapon) => weapon.id !== 'shortsword_right' && weapon.id !== 'shortsword_left')
          .map((w) => w.name);
      else if (weapon === 'simple_weapons')
        simpleWeapons = weaponsJSON
          .filter(
            (w) =>
              w.weaponType === t('weapons.types.simple_melee') ||
              w.weaponType === t('weapons.types.simple_ranged'),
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
});

const isArmorProficient = (armor: Armor) => {
  let isProficient = false;

  componentProps.classData?.classFeatures?.armor?.forEach((arm: string) => {
    if (armor.armorType === arm) isProficient = true;
  });

  return isProficient;
};
const isWeaponProficient = (weapon: Weapon) => {
  let isProficient = false;

  const weaponTypes = {
    simple_weapons: [t('weapons.types.simple_melee'), t('weapons.types.simple_ranged')],
    simple_melee: [t('weapons.types.simple_melee')],
    simple_ranged: [t('weapons.types.simple_ranged')],
    martial_weapons: [t('weapons.types.martial_melee'), t('weapons.types.martial_ranged')],
    martial_melee: [t('weapons.types.martial_melee')],
    martial_ranged: [t('weapons.types.martial_ranged')],
  };

  componentProps.classData?.classFeatures?.weapons?.forEach((weap: string) => {
    if (weaponTypes[weap as keyof typeof weaponTypes]) {
      weaponTypes[weap as keyof typeof weaponTypes].forEach((weaponType: string) => {
        if (weapon.weaponType === weaponType) isProficient = true;
      });
    } else {
      if (weapon.name === weap) isProficient = true;
    }
  });

  // Mark as proficient if race is proficient
  if (characterCreation.selectedRaceGetter?.bonuses?.proficiencies?.selected.length) {
    characterCreation.selectedRaceGetter.bonuses.proficiencies.selected.forEach((raceWeapon) => {
      if (weapon.id === raceWeapon) isProficient = true;
    });
  }

  return isProficient;
};
</script>

<template>
  <section class="class-features-area">
    <!-- <DescriptionDisplay
      :description="componentProps.classData.description"
      :descriptionList="componentProps.classData.descriptionList"
      :descriptionAfter="componentProps.classData.descriptionAfter"
    /> -->

    <div id="hp-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.hit_points') }}
      </h2>

      <section class="class-features-subarea">
        <!-- <GeneralDisplay
          :label="$t('general_labels.hit_dice')"
          :message="componentProps.classData.classFeatures.hitDice.description"
          messageSmall
        />

        <GeneralDisplay
          :label="$t('general_labels.hp_at_first_level')"
          :message="componentProps.classData.classFeatures.hitPointsAtFirstLevel.description"
          messageSmall
        />

        <GeneralDisplay
          :label="$t('general_labels.hp_at_higher_levels')"
          :message="componentProps.classData.classFeatures.hitPointsAtHigherLevels.description"
          messageSmall
        /> -->
      </section>
    </div>

    <!-- <div id="proficiency-bonus-area" class="feature-section">
      <h2 class="card-subheader">
        {{ $t('character_creation.classes.subtitles.proficiency_bonus') }}
      </h2>

      <section class="class-features-subarea">
        <GeneralDisplay
          :message="`+${componentProps.classData.classFeatures.levels.level1.proficiencyBonus}`"
          messageLarge
        />
      </section>
    </div> -->

    <!-- <div v-if="languages.length > 0" id="languages-area" class="feature-section">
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
    </div> -->

    <!-- <div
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
    </div> -->

    <!-- <div v-if="armorProficiencies.length > 0" id="armor-proficiencies-area" class="feature-section">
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
    </div> -->

    <!-- <div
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
    </div> -->

    <!-- <div v-if="toolProficiencies.length > 0" id="tool-proficiencies-area" class="feature-section">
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
    </div> -->

    <!-- <div v-if="equipment.length > 0" id="equipment-area" class="feature-section">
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
    </div> -->
  </section>
</template>

<style lang="scss" scoped>
// .class-features-area {
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   flex-wrap: wrap;
//   margin-bottom: -24px;

//   .class-features-subarea {
//     display: flex;
//     justify-content: center;
//     align-items: flex-start;
//     flex-wrap: wrap;
//     margin-bottom: 24px;

//     div {
//       margin: 12px;
//     }

//     ::v-deep .weapon-display .scroll-area {
//       margin-top: 20%;
//     }
//   }
// }

// @media (max-width: $phone) {
//   .class-features-area {
//     display: block;
//     margin: 12px;

//     ::v-deep {
//       .description-area {
//         margin: 0;
//       }
//     }
//   }
// }
</style>
