<script lang="ts" setup>
import { computed, onBeforeMount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { find, includes, indexOf, isEqual } from 'lodash';
import { useCharacterCreationStore } from '@/stores/characterCreation';

import armorsJSON from '@/dataJSON/armorsJSON';
import cantripsJSON from '@/dataJSON/spellsJSON/cantripsJSON';
import favoredEnemiesJSON from '@/dataJSON/favoredEnemiesJSON';
import favoredTerrainsJSON from '@/dataJSON/favoredTerrainsJSON';
import level1JSON from '@/dataJSON/spellsJSON/level1JSON';
import musicalInstrumentsJSON from '@/dataJSON/musicalInstrumentsJSON';
import skillsJSON from '@/dataJSON/skillsJSON';
import weaponsJSON from '@/dataJSON/weaponsJSON';

import ArmorDisplay from '@/components/general/ArmorDisplay.vue';
import GeneralTitleDisplay from '@/components/general/generalDisplays/GeneralTitleDisplay.vue';
import GeneralTitleTextbodyDisplay from '@/components/general/generalDisplays/GeneralTitleTextbodyDisplay.vue';
import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
import PackDisplay from '@/components/general/PackDisplay.vue';
import SpellDisplay from '@/components/general/SpellDisplay.vue';
import WeaponDisplay from '@/components/general/WeaponDisplay.vue';

import type {
  Armor,
  CharacterClass,
  CharacterClassBonuses,
  DragonWithDamageType,
  EquipmentItem,
  Spell,
  Weapon,
} from '@/global-types';

export interface Props {
  classData: CharacterClass;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const { t } = useI18n();

const emit = defineEmits(['all-bonuses-selected', 'spell-modal-open']);

const characterCreationStore = useCharacterCreationStore();

const allowedEnemyLanguages = ref<string[]>([]);
const availableLands = {
  arctic: [
    t('character_creation.classes.druid.lands.arctic.hold_person'),
    t('character_creation.classes.druid.lands.arctic.spike_growth'),
    t('character_creation.classes.druid.lands.arctic.sleet_storm'),
    t('character_creation.classes.druid.lands.arctic.slow'),
    t('character_creation.classes.druid.lands.arctic.freedom_of_movement'),
    t('character_creation.classes.druid.lands.arctic.ice_storm'),
    t('character_creation.classes.druid.lands.arctic.commune_with_nature'),
    t('character_creation.classes.druid.lands.arctic.cone_of_cold'),
  ],
  coastal: [
    t('character_creation.classes.druid.lands.coastal.mirror_image'),
    t('character_creation.classes.druid.lands.coastal.misty_step'),
    t('character_creation.classes.druid.lands.coastal.water_breathing'),
    t('character_creation.classes.druid.lands.coastal.water_walk'),
    t('character_creation.classes.druid.lands.coastal.control_water'),
    t('character_creation.classes.druid.lands.coastal.freedom_of_movement'),
    t('character_creation.classes.druid.lands.coastal.conjure_elemental'),
    t('character_creation.classes.druid.lands.coastal.scrying'),
  ],
  desert: [
    t('character_creation.classes.druid.lands.desert.blur'),
    t('character_creation.classes.druid.lands.desert.silence'),
    t('character_creation.classes.druid.lands.desert.create_food_and_water'),
    t('character_creation.classes.druid.lands.desert.protection_from_energy'),
    t('character_creation.classes.druid.lands.desert.blight'),
    t('character_creation.classes.druid.lands.desert.hallucinatory_terrain'),
    t('character_creation.classes.druid.lands.desert.insect_plague'),
    t('character_creation.classes.druid.lands.desert.wall_of_stone'),
  ],
  forest: [
    t('character_creation.classes.druid.lands.forest.barkskin'),
    t('character_creation.classes.druid.lands.forest.spider_climb'),
    t('character_creation.classes.druid.lands.forest.call_lightning'),
    t('character_creation.classes.druid.lands.forest.plant_growth'),
    t('character_creation.classes.druid.lands.forest.divination'),
    t('character_creation.classes.druid.lands.forest.freedom_of_movement'),
    t('character_creation.classes.druid.lands.forest.commune_with_nature'),
    t('character_creation.classes.druid.lands.forest.tree_stride'),
  ],
  grassland: [
    t('character_creation.classes.druid.lands.grassland.invisibility'),
    t('character_creation.classes.druid.lands.grassland.pass_without_trace'),
    t('character_creation.classes.druid.lands.grassland.daylight'),
    t('character_creation.classes.druid.lands.grassland.haste'),
    t('character_creation.classes.druid.lands.grassland.divination'),
    t('character_creation.classes.druid.lands.grassland.freedom_of_movement'),
    t('character_creation.classes.druid.lands.grassland.dream'),
    t('character_creation.classes.druid.lands.grassland.insect_plague'),
  ],
  mountain: [
    t('character_creation.classes.druid.lands.mountain.spider_climb'),
    t('character_creation.classes.druid.lands.mountain.spike_growth'),
    t('character_creation.classes.druid.lands.mountain.lightning_bolt'),
    t('character_creation.classes.druid.lands.mountain.meld_into_stone'),
    t('character_creation.classes.druid.lands.mountain.stone_shape'),
    t('character_creation.classes.druid.lands.mountain.stoneskin'),
    t('character_creation.classes.druid.lands.mountain.passwall'),
    t('character_creation.classes.druid.lands.mountain.wall_of_stone'),
  ],
  swamp: [
    t('character_creation.classes.druid.lands.swamp.acid_arrow'),
    t('character_creation.classes.druid.lands.swamp.darkness'),
    t('character_creation.classes.druid.lands.swamp.water_walk'),
    t('character_creation.classes.druid.lands.swamp.stinking_cloud'),
    t('character_creation.classes.druid.lands.swamp.freedom_of_movement'),
    t('character_creation.classes.druid.lands.swamp.locate_creature'),
    t('character_creation.classes.druid.lands.swamp.insect_plague'),
    t('character_creation.classes.druid.lands.swamp.scrying'),
  ],
};

const bonuses = computed((): CharacterClassBonuses => {
  return componentProps.classData?.bonuses || {};
});
const selectedCantripIDs = computed((): string[] => {
  return bonuses.value?.cantrips?.selected?.map((spell) => spell.id) || [];
});
const selectedLevel1SpellIDs = computed((): string[] => {
  return bonuses.value?.level1Spells?.selected?.map((spell) => spell.id) || [];
});

onBeforeMount((): void => {
  if (bonuses.value?.cantrips?.amount) {
    const allowedCantrips: Spell[] = [];
    if (componentProps.classData?.classFeatures?.availableSpells?.cantrips?.length) {
      cantripsJSON.forEach((cantrip) => {
        componentProps.classData?.classFeatures?.availableSpells?.cantrips?.forEach((choice) => {
          if (choice === cantrip.id) allowedCantrips.push(cantrip);
        });
      });
    }
    bonuses.value.cantrips.choices = allowedCantrips;
  }

  if (bonuses.value?.enemyLanguages?.choices[0] === 'all') {
    const langs = favoredEnemiesJSON.map((enemy) => enemy.languageIDs);
    const langsConcat = ([] as string[]).concat(...langs);
    const uniqueLangs = [...new Set(langsConcat)];
    const uniqueLangIDs = uniqueLangs.map((lang) => lang.toLowerCase().split(' ').join('_'));
    bonuses.value.enemyLanguages.choices = uniqueLangIDs;
  }

  if (bonuses.value?.equipment?.choiceGroups) getAvailableItems();

  if (bonuses.value?.favoredEnemies?.choices[0] === 'all')
    bonuses.value.favoredEnemies.choices = favoredEnemiesJSON.map((enemy) => enemy.name);

  if (bonuses.value?.favoredTerrains?.choices[0] === 'all')
    bonuses.value.favoredTerrains.choices = favoredTerrainsJSON.map((terrain) => terrain.name);

  if (bonuses.value?.level1Spells?.amount) {
    const allowedLevel1Spells: Spell[] = [];
    if (componentProps.classData?.classFeatures?.availableSpells?.level1Spells?.length) {
      level1JSON.forEach((level1Spell) => {
        componentProps.classData?.classFeatures?.availableSpells?.level1Spells?.forEach(
          (choice) => {
            if (choice === level1Spell.id) allowedLevel1Spells.push(level1Spell);
          },
        );
      });
    }
    bonuses.value.level1Spells.choices = allowedLevel1Spells;
  }

  if (bonuses.value?.skills?.choices[0] === 'all')
    bonuses.value.skills.choices = skillsJSON.map((skill) => skill.name);

  if (bonuses.value?.tools?.choices?.length) {
    const choices: string[] = [];
    bonuses.value.tools.choices.forEach((choice) => {
      if (choice === 'musical_instruments') {
        musicalInstrumentsJSON
          .map((instrument) => instrument.name)
          .forEach((instrument) => {
            choices.push(instrument);
          });
      } else choices.push(choice);
    });
    bonuses.value.tools.choices = choices;
  }

  checkIsValid();
});

onMounted((): void => {
  filterEnemyLanguages();
  checkIsValid();
});

const checkIsValid = (): void => {
  let cantripsAreValid = false;
  let dragonAncestorsAreValid = false;
  let enemyLanguagesAreValid = false;
  let equipmentSelectionsAreValid = true;
  let expertisesAreValid = false;
  let favoredEnemiesAreValid = false;
  let favoredTerrainsAreValid = false;
  let fightingStylesAreValid = false;
  let landsAreValid = false;
  let level1SpellsAreValid = false;
  let skillsAreValid = false;
  let toolsAreValid = false;

  if (bonuses.value?.cantrips && Object.entries(bonuses.value?.cantrips)?.length > 0) {
    if (bonuses.value?.cantrips.amount === 0) cantripsAreValid = true;
  } else cantripsAreValid = true;

  if (
    bonuses.value?.dragonAncestors &&
    Object.entries(bonuses.value?.dragonAncestors)?.length > 0
  ) {
    if (bonuses.value?.dragonAncestors.amount === 0) dragonAncestorsAreValid = true;
  } else dragonAncestorsAreValid = true;

  if (bonuses.value?.enemyLanguages && Object.entries(bonuses.value?.enemyLanguages)?.length > 0) {
    if (bonuses.value?.enemyLanguages.amount === 0) enemyLanguagesAreValid = true;
  } else enemyLanguagesAreValid = true;

  const equipmentListsValidity: boolean[] = [];
  bonuses.value?.equipment?.choiceGroups?.forEach((choiceGroup) => {
    equipmentListsValidity.push(choiceGroup?.amount === 0);
  });
  equipmentListsValidity.forEach((validList) => {
    if (!validList) equipmentSelectionsAreValid = false;
  });

  if (bonuses.value?.expertises && Object.entries(bonuses.value?.expertises)?.length > 0) {
    if (bonuses.value?.expertises.amount === 0) expertisesAreValid = true;
  } else expertisesAreValid = true;

  if (bonuses.value?.favoredEnemies && Object.entries(bonuses.value?.favoredEnemies)?.length > 0) {
    if (bonuses.value?.favoredEnemies.amount === 0) favoredEnemiesAreValid = true;
  } else favoredEnemiesAreValid = true;

  if (
    bonuses.value?.favoredTerrains &&
    Object.entries(bonuses.value?.favoredTerrains)?.length > 0
  ) {
    if (bonuses.value?.favoredTerrains.amount === 0) favoredTerrainsAreValid = true;
  } else favoredTerrainsAreValid = true;

  if (bonuses.value?.fightingStyles && Object.entries(bonuses.value?.fightingStyles)?.length > 0) {
    if (bonuses.value?.fightingStyles.amount === 0) fightingStylesAreValid = true;
  } else fightingStylesAreValid = true;

  if (bonuses.value?.lands && Object.entries(bonuses.value?.lands)?.length > 0) {
    if (bonuses.value?.lands.amount === 0) landsAreValid = true;
  } else landsAreValid = true;

  if (bonuses.value?.level1Spells && Object.entries(bonuses.value?.level1Spells)?.length > 0) {
    if (bonuses.value?.level1Spells.amount === 0) level1SpellsAreValid = true;
  } else level1SpellsAreValid = true;

  if (bonuses.value?.skills && Object.entries(bonuses.value?.skills)?.length > 0) {
    if (bonuses.value?.skills.amount === 0) skillsAreValid = true;
  } else skillsAreValid = true;

  if (bonuses.value?.tools && Object.entries(bonuses.value?.tools)?.length > 0) {
    if (bonuses.value?.tools.amount === 0) toolsAreValid = true;
  } else toolsAreValid = true;

  emit(
    'all-bonuses-selected',
    landsAreValid &&
      fightingStylesAreValid &&
      favoredEnemiesAreValid &&
      enemyLanguagesAreValid &&
      favoredTerrainsAreValid &&
      dragonAncestorsAreValid &&
      skillsAreValid &&
      expertisesAreValid &&
      cantripsAreValid &&
      level1SpellsAreValid &&
      toolsAreValid &&
      equipmentSelectionsAreValid,
  );
};
const filterEnemyLanguages = (): void => {
  if (bonuses.value?.favoredEnemies?.selected?.length) {
    const selectedEnemy = bonuses.value.favoredEnemies.selected[0].toLowerCase();
    allowedEnemyLanguages.value = favoredEnemiesJSON
      .filter((enemy) => enemy.id === selectedEnemy)[0]
      .languageIDs.map((lang) => lang.toLowerCase().split(' ').join('_'));
    if (bonuses.value?.enemyLanguages && !bonuses.value?.enemyLanguages?.selected?.length) {
      switch (selectedEnemy) {
        case 'beasts':
        case 'constructs':
        case 'oozes':
        case 'plants':
        case 'undead':
          bonuses.value.enemyLanguages.amount = 0;
          bonuses.value.enemyLanguages.selected = [];
          break;
        case 'celestials':
        case 'dragons':
        case 'elementals':
        case 'fey':
        case 'giants':
          bonuses.value.enemyLanguages.amount = 0;
          bonuses.value.enemyLanguages.selected.push(allowedEnemyLanguages.value[0]);
          break;
        case 'aberrations':
        case 'fiends':
        case 'monstrosities':
          bonuses.value.enemyLanguages.amount = 1;
          break;
        default:
          break;
      }
    }
  } else {
    if (bonuses.value?.enemyLanguages) {
      bonuses.value.enemyLanguages.amount = 0;
      bonuses.value.enemyLanguages.selected = [];
      allowedEnemyLanguages.value = [];
    }
  }
};
const getAvailableItems = () => {
  if (bonuses.value?.equipment?.choiceGroups) {
    bonuses.value.equipment.choiceGroups.forEach((choiceGroup, choiceGroupIndex) => {
      let availableItems: EquipmentItem[] = [];
      const totalAvailableItems: EquipmentItem[][] = [];

      choiceGroup.choices.forEach((choices) => {
        choices.forEach((choice) => {
          if (typeof choice === 'object') {
            availableItems.push(choice);
          }
          if (typeof choice === 'string' && choice === 'martial_weapons') {
            availableItems = availableItems.concat(
              weaponsJSON.filter(
                (weapon) =>
                  (weapon.weaponType === t('weapons.types.martial_melee') ||
                    weapon.weaponType === t('weapons.types.martial_ranged')) &&
                  weapon.id !== 'shortsword_right' &&
                  weapon.id !== 'shortsword_left',
              ),
            );
          }
          if (typeof choice === 'string' && choice === 'musical_instruments') {
            musicalInstrumentsJSON.forEach((instrument) => {
              availableItems.push(instrument);
            });
          }
          if (typeof choice === 'string' && choice === 'simple_melee_weapons') {
            availableItems = availableItems.concat(
              weaponsJSON.filter(
                (weapon) =>
                  weapon.weaponType === t('weapons.types.simple_melee') &&
                  weapon.id !== '2_daggers' &&
                  weapon.id !== '10_darts' &&
                  weapon.id !== '2_handaxes' &&
                  weapon.id !== '4_javelins' &&
                  weapon.id !== '5_javelins',
              ),
            );
          }
          if (typeof choice === 'string' && choice === 'simple_weapons') {
            availableItems = availableItems.concat(
              weaponsJSON.filter(
                (weapon) =>
                  (weapon.weaponType === t('weapons.types.simple_melee') ||
                    weapon.weaponType === t('weapons.types.simple_ranged')) &&
                  weapon.id !== '2_daggers' &&
                  weapon.id !== '10_darts' &&
                  weapon.id !== '2_handaxes' &&
                  weapon.id !== 'light_crossbow_20_bolts' &&
                  weapon.id !== '4_javelins' &&
                  weapon.id !== '5_javelins' &&
                  weapon.id !== 'shortbow_20_arrows',
              ),
            );
          }
          if (
            typeof choice === 'string' &&
            choice !== 'martial_weapons' &&
            choice !== 'musical_instruments' &&
            choice !== 'simple_melee_weapons' &&
            choice !== 'simple_weapons'
          ) {
            const weaponAndArmorNames: string[] = [];
            weaponsJSON.forEach((weapon) => {
              if (weapon.name === choice) {
                weaponAndArmorNames.push(choice);
                availableItems.push(weapon);
              }
            });
            armorsJSON.forEach((armor) => {
              if (armor.name === choice) {
                weaponAndArmorNames.push(choice);
                availableItems.push(armor);
              }
            });
            if (!weaponAndArmorNames.includes(choice)) availableItems.push(choice);
          }
        });

        // Filter duplicates from previous arrays
        const previousItems: EquipmentItem[] = totalAvailableItems.flat();
        const previousItemIDs: string[] = previousItems
          .filter((item) => typeof item === 'object' && 'id' in item)
          // @ts-expect-error The filter reduces to these types (which all have an ID): IDAndName | Armor | Weapon
          .map((item) => item.id);
        availableItems.forEach((item, itemIndex) => {
          if (
            includes(previousItems, item) ||
            (typeof item === 'object' && 'id' in item && previousItemIDs.includes(item.id))
          )
            availableItems.splice(itemIndex, 1);
        });
        totalAvailableItems.push(availableItems);
        availableItems = [];
      });

      if (bonuses.value.equipment?.choiceGroups)
        bonuses.value.equipment.choiceGroups[choiceGroupIndex].choices = totalAvailableItems;
    });
  }
};
const isArmorProficient = (armor: Armor): boolean => {
  let isProficient = false;
  componentProps.classData?.classFeatures?.armor?.forEach((arm) => {
    if (armor.armorType === arm) isProficient = true;
  });
  return isProficient;
};
const isWeaponProficient = (weapon: Weapon): boolean => {
  let isProficient = false;

  const weaponTypes = {
    simple_weapons: [t('weapons.types.simple_melee'), t('weapons.types.simple_ranged')],
    simple_melee: [t('weapons.types.simple_melee')],
    simple_ranged: [t('weapons.types.simple_ranged')],
    martial_weapons: [t('weapons.types.martial_melee'), t('weapons.types.martial_ranged')],
    martial_melee: [t('weapons.types.martial_melee')],
    martial_ranged: [t('weapons.types.martial_ranged')],
  };
  type WeaponTypesKey = keyof typeof weaponTypes;

  componentProps.classData?.classFeatures?.weapons?.forEach((weap) => {
    if (Object.keys(weaponTypes).includes(weap)) {
      // Using "as WeaponTypesKey" because the type is determined in the if statement, but not known by TS
      weaponTypes[weap as WeaponTypesKey].forEach((weaponType: string) => {
        if (weapon.weaponType === weaponType) isProficient = true;
      });
    } else {
      if (weapon.name === weap) isProficient = true;
    }
  });

  if (characterCreationStore.selectedRaceGetter?.bonuses?.proficiencies?.selected.length) {
    characterCreationStore.selectedRaceGetter.bonuses.proficiencies.selected.forEach(
      (raceWeapon) => {
        if (isEqual(weapon, raceWeapon)) isProficient = true;
      },
    );
  }

  return isProficient;
};
const updateDragonAncestorSelections = (dragonAncestor: DragonWithDamageType): void => {
  if (bonuses.value?.dragonAncestors?.selected) {
    if (bonuses.value.dragonAncestors.selected?.includes(dragonAncestor)) {
      bonuses.value.dragonAncestors.selected.splice(
        bonuses.value.dragonAncestors.selected.indexOf(dragonAncestor),
        1,
      );
      bonuses.value.dragonAncestors.amount++;
    } else {
      bonuses.value.dragonAncestors.selected.push(dragonAncestor);
      bonuses.value.dragonAncestors.amount--;
    }
    checkIsValid();
  }
};
const updateEnemyLanguageSelections = (enemyLanguage: string): void => {
  if (bonuses.value?.enemyLanguages?.selected) {
    if (bonuses.value.enemyLanguages.selected?.includes(enemyLanguage)) {
      bonuses.value.enemyLanguages.selected.splice(
        bonuses.value.enemyLanguages.selected.indexOf(enemyLanguage),
        1,
      );
      bonuses.value.enemyLanguages.amount++;
    } else {
      bonuses.value.enemyLanguages.selected.push(enemyLanguage);
      bonuses.value.enemyLanguages.amount--;
    }
    checkIsValid();
  }
};
const updateEquipmentSelections = (choice: EquipmentItem, choicesGroupIndex: number): void => {
  if (bonuses.value?.equipment?.choiceGroups?.[choicesGroupIndex]?.selected) {
    if (
      find(bonuses.value.equipment.choiceGroups[choicesGroupIndex].selected, choice) ||
      bonuses.value.equipment.choiceGroups[choicesGroupIndex].selected.includes(choice)
    ) {
      bonuses.value.equipment.choiceGroups[choicesGroupIndex].selected.splice(
        indexOf(bonuses.value.equipment.choiceGroups[choicesGroupIndex].selected, choice),
        1,
      );
      bonuses.value.equipment.choiceGroups[choicesGroupIndex].amount++;
    } else {
      bonuses.value.equipment.choiceGroups[choicesGroupIndex].selected.push(choice);
      bonuses.value.equipment.choiceGroups[choicesGroupIndex].amount--;
    }
    checkIsValid();
  }
};
const updateExpertiseSelections = (expertise: string): void => {
  if (bonuses.value?.expertises?.selected) {
    if (bonuses.value.expertises.selected.includes(expertise)) {
      bonuses.value.expertises.selected.splice(
        bonuses.value.expertises.selected.indexOf(expertise),
        1,
      );
      bonuses.value.expertises.amount++;
    } else {
      bonuses.value.expertises.selected.push(expertise);
      bonuses.value.expertises.amount--;
    }
    checkIsValid();
  }
};
const updateFavoredEnemySelections = (favoredEnemy: string): void => {
  if (bonuses.value?.favoredEnemies?.selected) {
    if (bonuses.value.favoredEnemies.selected.includes(favoredEnemy)) {
      bonuses.value.favoredEnemies.selected.splice(
        bonuses.value.favoredEnemies.selected.indexOf(favoredEnemy),
        1,
      );
      bonuses.value.favoredEnemies.amount++;
    } else {
      bonuses.value.favoredEnemies.selected.push(favoredEnemy);
      bonuses.value.favoredEnemies.amount--;
    }
    filterEnemyLanguages();
    checkIsValid();
  }
};
const updateFavoredTerrainSelections = (favoredTerrain: string): void => {
  if (bonuses.value?.favoredTerrains?.selected) {
    if (bonuses.value.favoredTerrains.selected.includes(favoredTerrain)) {
      bonuses.value.favoredTerrains.selected.splice(
        bonuses.value.favoredTerrains.selected.indexOf(favoredTerrain),
        1,
      );
      bonuses.value.favoredTerrains.amount++;
    } else {
      bonuses.value.favoredTerrains.selected.push(favoredTerrain);
      bonuses.value.favoredTerrains.amount--;
    }
    checkIsValid();
  }
};
const updateFightingStyleSelections = (fightingStyle: string): void => {
  if (bonuses.value?.fightingStyles?.selected) {
    if (bonuses.value.fightingStyles.selected.includes(fightingStyle)) {
      bonuses.value.fightingStyles.selected.splice(
        bonuses.value.fightingStyles.selected.indexOf(fightingStyle),
        1,
      );
      bonuses.value.fightingStyles.amount++;
    } else {
      bonuses.value.fightingStyles.selected.push(fightingStyle);
      bonuses.value.fightingStyles.amount--;
    }
    checkIsValid();
  }
};
const updateLandSelections = (land: string): void => {
  if (bonuses.value?.lands?.selected) {
    if (bonuses.value.lands.selected.includes(land)) {
      bonuses.value.lands.selected.splice(bonuses.value.lands.selected.indexOf(land), 1);
      bonuses.value.lands.amount++;
    } else {
      bonuses.value.lands.selected.push(land);
      bonuses.value.lands.amount--;
    }
    checkIsValid();
  }
};
const updateSkillSelections = (skill: string): void => {
  if (bonuses.value?.skills?.selected) {
    if (bonuses.value.skills.selected.includes(skill)) {
      bonuses.value.skills.selected.splice(bonuses.value.skills.selected.indexOf(skill), 1);
      bonuses.value.skills.amount++;

      if (bonuses.value?.expertises?.selected?.includes(skill)) {
        bonuses.value.expertises.selected.splice(
          bonuses.value.expertises.selected.indexOf(skill),
          1,
        );
        bonuses.value.expertises.amount++;
      }
    } else {
      bonuses.value.skills.selected.push(skill);
      bonuses.value.skills.amount--;
    }
    checkIsValid();
  }
};
const updateSpellSelections = (type: 'cantrips' | 'level1Spells', spell: Spell): void => {
  const spellBonusData = bonuses.value[type];
  if (typeof spellBonusData === 'object') {
    if (includes(spellBonusData.selected, spell)) {
      spellBonusData.selected.splice(indexOf(spellBonusData.selected, spell), 1);
      spellBonusData.amount++;
    } else {
      spellBonusData.selected.push(spell);
      spellBonusData.amount--;
    }
    checkIsValid();
  }
};
const updateToolSelections = (tool: string): void => {
  if (bonuses.value?.tools?.selected) {
    if (bonuses.value.tools.selected.includes(tool)) {
      bonuses.value.tools.selected.splice(bonuses.value.tools.selected.indexOf(tool), 1);
      bonuses.value.tools.amount++;
    } else {
      bonuses.value.tools.selected.push(tool);
      bonuses.value.tools.amount--;
    }
    checkIsValid();
  }
};
const waitAndThenEmitSpellModalIsOpen = (e: Event): void => {
  setTimeout(() => {
    emit('spell-modal-open', e);
  }, 10);
};
</script>

<template>
  <div
    class="bonus-selections"
    :class="{ 'class-selected': characterCreationStore.selectedClassGetter?.id }"
  >
    <h1 class="bonus-header text-center">
      {{ $t('general_labels.select_bonus') }}
    </h1>
    <h2
      v-if="characterCreationStore.selectedClassGetter?.id"
      class="bonus-deselect-subheader text-center"
    >
      {{ $t('character_creation.races.selected_race_subtitle') }}
    </h2>

    <div v-if="bonuses?.lands && bonuses?.lands.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.lands.amount }}
        {{ $t('general_labels.land', bonuses.lands.amount) }}
      </h2>
      <h3 class="secondary-subheader">
        {{ $t('character_creation.classes.druid.land') }}
      </h3>
      <div class="bonus-item-area">
        <!-- ! TODO: Update this so they can look at spells before choosing a land -->
        <!-- <button
          v-for="(land, landIndex) in bonuses.lands.choices"
          :id="`land-bonus-${landIndex}`"
          :key="`land-bonus-${landIndex}`"
          class="bonus-item card pack-item land-item"
          :class="{ selected: bonuses.lands.selected.includes(land) }"
          :title="`${$t(`character_creation.classes.druid.lands.${land}.title`)} ${$t(
            'character_creation.classes.modal.buttons.titles.land_bonus',
          )}`"
          :disabled="!bonuses.lands.selected.includes(land) && bonuses.lands.amount === 0"
          @click="updateLandSelections(land)"
        >
          <div class="pack-div">
            <p class="class-feature-title">
              {{ $t(`character_creation.classes.druid.lands.${land}.title`) }}
            </p>
            <div class="pack-items-list">
              <ul>
                <li
                  v-for="(landSpell, landSpellIndex) in availableLands[land]"
                  :key="`land-spell-${landSpellIndex}`"
                >
                  {{ landSpell }}
                </li>
              </ul>
            </div>
          </div>
        </button> -->
      </div>
    </div>

    <div v-if="bonuses?.fightingStyles && bonuses?.fightingStyles?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.fightingStyles.amount }}
        {{ $t('general_labels.fighting_style', bonuses.fightingStyles.amount) }}
      </h2>
      <h3 class="secondary-subheader">
        {{ $t('character_creation.classes.fighter.fighting_style') }}
      </h3>
      <div class="bonus-item-area">
        <GeneralTitleTextbodyDisplay
          v-for="(fightingStyle, fightingStyleIndex) in bonuses.fightingStyles.choices"
          :id="`fighting-style-bonus-${fightingStyleIndex}`"
          :key="`fighting-style-bonus-${fightingStyleIndex}`"
          class="bonus-item"
          :class="{
            selected: bonuses.fightingStyles.selected.includes(fightingStyle),
          }"
          :disabled="
            !bonuses.fightingStyles.selected.includes(fightingStyle) &&
            bonuses.fightingStyles.amount === 0
          "
          :title="$t(`character_creation.classes.fighter.fighting_styles.${fightingStyle}.title`)"
          :textbody="
            $t(`character_creation.classes.fighter.fighting_styles.${fightingStyle}.description`)
          "
          isButton
          textbodySmall
          @click="updateFightingStyleSelections(fightingStyle)"
        />
      </div>
    </div>

    <div v-if="bonuses?.favoredEnemies && bonuses?.favoredEnemies?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.favoredEnemies.amount }}
        {{ $t('general_labels.favored_enemy', bonuses.favoredEnemies.amount) }}
      </h2>
      <h3 class="secondary-subheader">
        {{ $t('character_creation.classes.ranger.favored_enemy.subheader') }}
      </h3>
      <div class="bonus-item-area">
        <GeneralTitleDisplay
          v-for="(favoredEnemy, favoredEnemyIndex) in bonuses.favoredEnemies.choices"
          :id="`favored-enemy-bonus-${favoredEnemyIndex}`"
          :key="`favored-enemy-bonus-${favoredEnemyIndex}`"
          class="bonus-item"
          :class="{
            selected: bonuses.favoredEnemies.selected.includes(favoredEnemy),
          }"
          :disabled="
            !bonuses.favoredEnemies.selected.includes(favoredEnemy) &&
            bonuses.favoredEnemies.amount === 0
          "
          :title="favoredEnemy"
          isButton
          @click="updateFavoredEnemySelections(favoredEnemy)"
        />
      </div>
    </div>

    <div
      v-if="bonuses?.favoredEnemies && bonuses?.favoredEnemies?.choices && bonuses.enemyLanguages"
      class="bonus-section"
    >
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.enemyLanguages.amount }}
        {{ $t('general_labels.enemy_language', bonuses.enemyLanguages.amount) }}
      </h2>
      <h3 class="secondary-subheader">
        {{ $t('character_creation.classes.ranger.enemy_languages') }}
      </h3>
      <div class="bonus-item-area">
        <LanguageDisplay
          v-for="(enemyLanguage, enemyLanguageIndex) in bonuses.enemyLanguages.choices"
          :id="`enemy-languages-bonus-${enemyLanguageIndex}`"
          :key="`enemy-languages-bonus-${enemyLanguageIndex}`"
          class="bonus-item"
          :class="{
            selected: bonuses.enemyLanguages.selected.includes(enemyLanguage),
          }"
          :disabled="
            (!bonuses.enemyLanguages.selected.includes(enemyLanguage) &&
              bonuses.enemyLanguages.amount === 0) ||
            !allowedEnemyLanguages.includes(enemyLanguage)
          "
          :languageID="enemyLanguage"
          @click="updateEnemyLanguageSelections(enemyLanguage)"
        />
      </div>
    </div>

    <div v-if="bonuses?.favoredTerrains && bonuses?.favoredTerrains?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.favoredTerrains.amount }}
        {{ $t('general_labels.favored_terrain', bonuses.favoredTerrains.amount) }}
      </h2>
      <h3 class="secondary-subheader">
        {{ $t('character_creation.classes.ranger.favored_terrain.subheader') }}
      </h3>
      <div class="bonus-item-area">
        <GeneralTitleDisplay
          v-for="(favoredTerrain, favoredTerrainIndex) in bonuses.favoredTerrains.choices"
          :id="`favored-terrain-bonus-${favoredTerrainIndex}`"
          :key="`favored-terrain-bonus-${favoredTerrainIndex}`"
          class="bonus-item"
          :class="{
            selected: bonuses.favoredTerrains.selected.includes(favoredTerrain),
          }"
          :disabled="
            !bonuses.favoredTerrains.selected.includes(favoredTerrain) &&
            bonuses.favoredTerrains.amount === 0
          "
          :title="favoredTerrain"
          isButton
          @click="updateFavoredTerrainSelections(favoredTerrain)"
        />
      </div>
    </div>

    <div v-if="bonuses?.dragonAncestors && bonuses?.dragonAncestors?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.dragonAncestors.amount }}
        {{ $t('general_labels.dragon_ancestor', bonuses.dragonAncestors.amount) }}
      </h2>
      <h3 class="secondary-subheader">
        {{ $t('character_creation.classes.sorcerer.dragon_ancestor.subheader') }}
      </h3>
      <div class="bonus-item-area">
        <GeneralTitleTextbodyDisplay
          v-for="(dragonAncestor, dragonAncestorIndex) in bonuses.dragonAncestors.choices"
          :id="`dragon-ancestor-bonus-${dragonAncestorIndex}`"
          :key="`dragon-ancestor-bonus-${dragonAncestorIndex}`"
          class="bonus-item"
          :class="{
            selected: bonuses.dragonAncestors.selected.includes(dragonAncestor),
          }"
          :disabled="
            !bonuses.dragonAncestors.selected.includes(dragonAncestor) &&
            bonuses.dragonAncestors.amount === 0
          "
          :title="dragonAncestor.dragon"
          :textbody="dragonAncestor.damageType"
          isButton
          @click="updateDragonAncestorSelections(dragonAncestor)"
        />
      </div>
    </div>

    <div v-if="bonuses?.skills && bonuses?.skills.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.skills.amount }}
        {{ $t('general_labels.skill_proficiency', bonuses.skills.amount) }}
      </h2>
      <div class="bonus-item-area">
        <GeneralTitleDisplay
          v-for="(skill, skillIndex) in bonuses.skills.choices"
          :id="`skill-bonus-${skillIndex}`"
          :key="`skill-bonus-${skillIndex}`"
          class="bonus-item"
          :class="{ selected: bonuses.skills.selected.includes(skill) }"
          :disabled="!bonuses.skills.selected.includes(skill) && bonuses.skills.amount === 0"
          :title="skill"
          isButton
          @click="updateSkillSelections(skill)"
        />
      </div>
    </div>

    <div v-if="bonuses?.expertises && bonuses?.expertises?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.expertises.amount }}
        {{ $t('general_labels.expertise', bonuses.expertises.amount) }}
      </h2>
      <h3 class="secondary-subheader mb-0">
        {{ $t('character_creation.classes.rogue.expertise.subheader_1') }}
      </h3>
      <h3 class="secondary-subheader">
        {{ $t('character_creation.classes.rogue.expertise.subheader_2') }}
      </h3>
      <div class="bonus-item-area">
        <GeneralTitleDisplay
          v-for="(expertise, expertiseIndex) in bonuses.expertises.choices"
          :id="`expertise-bonus-${expertiseIndex}`"
          :key="`expertise-bonus-${expertiseIndex}`"
          class="bonus-item"
          :class="{ selected: bonuses.expertises.selected.includes(expertise) }"
          :disabled="
            (!bonuses.expertises.selected.includes(expertise) && bonuses.expertises.amount === 0) ||
            (!bonuses.skills?.selected.includes(expertise) && expertiseIndex !== 0)
          "
          :title="expertise"
          isButton
          @click="updateExpertiseSelections(expertise)"
        />
      </div>
    </div>

    <div v-if="bonuses?.cantrips && bonuses?.cantrips?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.cantrips.amount }}
        {{ $t('general_labels.cantrip', bonuses.cantrips.amount) }}
      </h2>
      <div class="bonus-item-area">
        <SpellDisplay
          v-for="(cantrip, cantripIndex) in bonuses.cantrips.choices"
          :id="`cantrip-bonus-${cantripIndex}`"
          :key="`cantrip-bonus-${cantripIndex}`"
          :class="{ 'selected-spell': bonuses.cantrips.selected.includes(cantrip) }"
          :disabled="!includes(bonuses.cantrips.selected, cantrip) && bonuses.cantrips.amount === 0"
          :spell="cantrip"
          spellLevel="cantrip"
          :learnedSpellIDs="selectedCantripIDs"
          @spell-forgotten="updateSpellSelections('cantrips', cantrip)"
          @spell-learned="updateSpellSelections('cantrips', cantrip)"
          @spell-modal-open="waitAndThenEmitSpellModalIsOpen($event)"
        />
      </div>
    </div>

    <div v-if="bonuses?.level1Spells && bonuses?.level1Spells?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.level1Spells.amount }}
        {{ $t('general_labels.level_1_spell', bonuses.level1Spells.amount) }}
      </h2>
      <div class="bonus-item-area">
        <SpellDisplay
          v-for="(level1Spell, level1SpellIndex) in bonuses.level1Spells.choices"
          :id="`level-1-spell-bonus-${level1SpellIndex}`"
          :key="`level-1-spell-bonus-${level1SpellIndex}`"
          :class="{ 'selected-spell': bonuses.level1Spells.selected.includes(level1Spell) }"
          :disabled="
            !bonuses.level1Spells.selected.includes(level1Spell) &&
            bonuses.level1Spells.amount === 0
          "
          :spell="level1Spell"
          spellLevel="level1"
          :learnedSpellIDs="selectedLevel1SpellIDs"
          @spell-forgotten="updateSpellSelections('level1Spells', level1Spell)"
          @spell-learned="updateSpellSelections('level1Spells', level1Spell)"
          @spell-modal-open="waitAndThenEmitSpellModalIsOpen($event)"
        />
      </div>
    </div>

    <div v-if="bonuses?.tools && bonuses?.tools?.choices" class="bonus-section">
      <h2 class="primary-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.tools.amount }}
        {{ $t('general_labels.tool_proficiency', bonuses.tools.amount) }}
      </h2>
      <div class="bonus-item-area">
        <GeneralTitleDisplay
          v-for="(tool, toolIndex) in bonuses.tools.choices"
          :id="`tool-bonus-${toolIndex}`"
          :key="`tool-bonus-${toolIndex}`"
          class="bonus-item"
          :class="{ selected: bonuses.tools.selected.includes(tool) }"
          :disabled="!bonuses.tools.selected.includes(tool) && bonuses.tools.amount === 0"
          :title="tool"
          isButton
          @click="updateToolSelections(tool)"
        />
      </div>
    </div>

    <div v-if="bonuses?.equipment && bonuses?.equipment?.choiceGroups" class="bonus-section">
      <div
        v-for="(choiceGroup, choiceGroupIndex) in bonuses.equipment.choiceGroups"
        :key="`equipment-choice-${choiceGroupIndex}`"
        class="bonus-section-loop"
      >
        <h2 class="primary-subheader">
          {{ $t('general_labels.choose') }}
          {{ choiceGroup.amount }}
          {{ $t('general_labels.equipment_item', choiceGroup.amount) }}
        </h2>
        <div
          v-for="(choices, choicesIndex) in choiceGroup.choices"
          :key="`equipment-item-group-${choicesIndex}`"
          class="bonus-item-area item-group-area"
          :class="{
            'item-group-area-or': choicesIndex < choiceGroup.choices.length - 1,
          }"
        >
          <div
            v-for="(item, itemIndex) in choices"
            :id="`equipment-bonus-${itemIndex}`"
            :key="`equipment-item-${itemIndex}`"
            class="sub-area d-flex"
          >
            <ArmorDisplay
              v-if="typeof item === 'object' && 'armorType' in item"
              class="bonus-item"
              :class="{
                selected: typeof find(choiceGroup.selected, item) === 'object',
              }"
              :disabled="!find(choiceGroup.selected, item) && choiceGroup.amount === 0"
              :armor="item"
              :proficient="isArmorProficient(item)"
              @click="
                updateEquipmentSelections(
                  item,
                  indexOf(bonuses.equipment?.choiceGroups, choiceGroup),
                )
              "
            />
            <WeaponDisplay
              v-else-if="typeof item === 'object' && 'weaponType' in item"
              class="bonus-item"
              :class="{
                selected: typeof find(choiceGroup.selected, item) === 'object',
              }"
              :disabled="!find(choiceGroup.selected, item) && choiceGroup.amount === 0"
              :weapon="item"
              :proficient="isWeaponProficient(item)"
              @click="
                updateEquipmentSelections(
                  item,
                  indexOf(bonuses.equipment?.choiceGroups, choiceGroup),
                )
              "
            />
            <PackDisplay
              v-else-if="typeof item === 'object' && 'pack' in item"
              class="bonus-item"
              :class="{
                selected: typeof find(choiceGroup.selected, item) === 'object',
              }"
              :disabled="!find(choiceGroup.selected, item) && choiceGroup.amount === 0"
              :packID="item.pack"
              @click="
                updateEquipmentSelections(
                  item,
                  indexOf(bonuses.equipment?.choiceGroups, choiceGroup),
                )
              "
            />
            <GeneralTitleDisplay
              v-else-if="typeof item === 'object'"
              class="bonus-item"
              :class="{
                selected: choiceGroup.selected.includes(item),
              }"
              :disabled="!choiceGroup.selected.includes(item) && choiceGroup.amount === 0"
              :title="item.name"
              isButton
              @click="
                updateEquipmentSelections(
                  item,
                  indexOf(bonuses.equipment?.choiceGroups, choiceGroup),
                )
              "
            />
            <GeneralTitleDisplay
              v-else-if="typeof item === 'string'"
              class="bonus-item"
              :class="{
                selected: choiceGroup.selected.includes(item),
              }"
              :disabled="!choiceGroup.selected.includes(item) && choiceGroup.amount === 0"
              :title="item"
              isButton
              @click="
                updateEquipmentSelections(
                  item,
                  indexOf(bonuses.equipment?.choiceGroups, choiceGroup),
                )
              "
            />
          </div>
          <p v-if="choicesIndex < choiceGroup.choices.length - 1" class="equipment-or py-2">
            {{ $t('general_labels.or').toUpperCase() }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.class-selected {
  .bonus-item {
    pointer-events: none;
  }
}

.selected {
  border: solid 4px var(--secondary-text-color) !important;
}
.selected-spell {
  ::v-deep(.spell-display) {
    border: solid 4px var(--secondary-text-color) !important;
  }
}

.bonus-deselect-subheader {
  color: $error;
}
.bonus-section {
  text-align: center;

  .primary-subheader {
    margin-top: 16px;
  }

  .secondary-subheader {
    width: 70%;
    margin: 0 auto 4px auto;
  }

  .bonus-item-area {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;

    .bonus-item {
      margin: 8px;
      border: solid 4px transparent;
    }
  }

  .equipment-or {
    width: 100%;
    font-weight: bold;
    font-size: 20px;
  }
}
</style>
