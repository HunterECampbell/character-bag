<!-- <script>
import { mapGetters } from 'vuex';

export default {
  computed: {
    ...mapGetters('characterCreation', ['selectedClass', 'selectedRace']),
    favoredEnemies() {
      let choices = [];
      if (this.bonuses?.favoredEnemies) {
        if (this.bonuses?.favoredEnemies?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.favoredEnemies.choices = favoredEnemiesJSON.map((enemy) => enemy.name);
        }
        choices = this.bonuses.favoredEnemies;
      }
      return choices;
    },
    favoredTerrains() {
      let choices = [];
      if (this.bonuses?.favoredTerrains) {
        if (this.bonuses?.favoredTerrains?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.favoredTerrains.choices = favoredTerrainsJSON.map((terrain) => terrain.name);
        }
        choices = this.bonuses.favoredTerrains;
      }
      return choices;
    },
    level1Spells() {
      let allowedLevel1Spells = [];
      let filteredLevel1Spells = {};

      if (
        this.classData?.classFeatures?.availableSpells?.level1Spells?.length > 0 &&
        this.classData?.bonuses?.level1Spells
      ) {
        level1JSON.forEach((level1Spell) => {
          this.classData?.classFeatures?.availableSpells?.level1Spells.forEach((choice) => {
            if (choice === level1Spell.id) {
              level1Spell.level = 'level1Spell';
              allowedLevel1Spells.push(level1Spell);
            }
          });
        });

        filteredLevel1Spells = {
          choices: allowedLevel1Spells,
          amount: this.bonuses.level1Spells.amount,
          selected: this.bonuses.level1Spells.selected,
        };
      }

      return filteredLevel1Spells;
    },
    selectedCantripIDs() {
      const selectedCantripIDs = this.bonuses.cantrips.selected.map((cantrip) => {
        return cantrip.id;
      });
      return selectedCantripIDs;
    },
    selectedLevel1SpellIDs() {
      const selectedLevel1SpellIDs = this.bonuses.level1Spells.selected.map((level1Spell) => {
        return level1Spell.id;
      });
      return selectedLevel1SpellIDs;
    },
    skills() {
      let choices = [];
      if (this.bonuses?.skills) {
        if (this.bonuses?.skills?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.skills.choices = skillsJSON.map((skill) => skill.name);
        }
        choices = this.bonuses.skills;
      }
      return choices;
    },
    spellModifiers() {
      let choices = [];
      if (this.bonuses?.spellModifiers) {
        if (this.bonuses?.spellModifiers?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.spellModifiers.choices = statsJSON.map((stat) => stat.name);
        }
        choices = this.bonuses.spellModifiers;
      }
      return choices;
    },
    stats() {
      let choices = [];
      if (this.bonuses?.stats) {
        if (this.bonuses?.stats?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.stats.choices = statsJSON.map((stat) => stat.name);
        }
        choices = this.bonuses.stats;
      }
      return choices;
    },
    tools() {
      let choices = [];
      if (this.bonuses?.tools?.choices?.length > 0) {
        this.bonuses?.tools?.choices?.forEach((choice) => {
          if (choice === 'musical_instruments')
            choices.push(musicalInstrumentsJSON.map((instrument) => instrument.name));
          else choices.push(choice);
        });
        // eslint-disable-next-line vue/no-side-effects-in-computed-properties
        this.bonuses.tools.choices = choices.flat();
        choices = this.bonuses.tools;
      }
      return choices;
    },
  },
  created() {
    this.filterEnemyLanguages();
    this.checkIsValid();
  },
  methods: {
    checkIsAPack(item) {
      return item[0].pack;
    },
    checkIsValid() {
      let landsAreValid = false;
      let fightingStylesAreValid = false;
      let favoredEnemiesAreValid = false;
      let enemyLanguagesAreValid = false;
      let favoredTerrainsAreValid = false;
      let dragonAncestorsAreValid = false;
      let hitPointsAreValid = false;
      let statsAreValid = false;
      let skillsAreValid = false;
      let expertisesAreValid = false;
      let spellModifiersAreValid = false;
      let cantripsAreValid = false;
      let level1SpellsAreValid = false;
      let toolsAreValid = false;
      let armorsAreValid = false;
      let weaponsAreValid = false;
      let equipmentSelectionsAreValid = true;

      if (bonuses.value?.lands && Object.entries(bonuses.value?.lands)?.length > 0) {
        if (bonuses.value?.lands.amount === 0) landsAreValid = true;
      } else landsAreValid = true;

      if (bonuses.value?.fightingStyles && Object.entries(bonuses.value?.fightingStyles)?.length > 0) {
        if (bonuses.value?.fightingStyles.amount === 0) fightingStylesAreValid = true;
      } else fightingStylesAreValid = true;

      if (bonuses.value?.favoredEnemies && Object.entries(bonuses.value?.favoredEnemies)?.length > 0) {
        if (bonuses.value?.favoredEnemies.amount === 0) favoredEnemiesAreValid = true;
      } else favoredEnemiesAreValid = true;

      if (bonuses.value?.enemyLanguages && Object.entries(bonuses.value?.enemyLanguages)?.length > 0) {
        if (bonuses.value?.enemyLanguages.amount === 0) enemyLanguagesAreValid = true;
      } else enemyLanguagesAreValid = true;

      if (bonuses.value?.favoredTerrains && Object.entries(bonuses.value?.favoredTerrains)?.length > 0) {
        if (bonuses.value?.favoredTerrains.amount === 0) favoredTerrainsAreValid = true;
      } else favoredTerrainsAreValid = true;

      if (bonuses.value?.dragonAncestors && Object.entries(bonuses.value?.dragonAncestors)?.length > 0) {
        if (bonuses.value?.dragonAncestors.amount === 0) dragonAncestorsAreValid = true;
      } else dragonAncestorsAreValid = true;

      if (bonuses.value?.hitPoints && Object.entries(bonuses.value?.hitPoints)?.length > 0) {
        if (bonuses.value?.hitPoints.amount === 0) hitPointsAreValid = true;
      } else hitPointsAreValid = true;

      if (bonuses.value?.stats && Object.entries(bonuses.value?.stats)?.length > 0) {
        if (bonuses.value?.stats.amount === 0) statsAreValid = true;
      } else statsAreValid = true;

      if (bonuses.value?.skills && Object.entries(bonuses.value?.skills)?.length > 0) {
        if (bonuses.value?.skills.amount === 0) skillsAreValid = true;
      } else skillsAreValid = true;

      if (bonuses.value?.expertises && Object.entries(bonuses.value?.expertises)?.length > 0) {
        if (bonuses.value?.expertises.amount === 0) expertisesAreValid = true;
      } else expertisesAreValid = true;

      if (bonuses.value?.spellModifiers && Object.entries(bonuses.value?.spellModifiers)?.length > 0) {
        if (bonuses.value?.spellModifiers.amount === 0) spellModifiersAreValid = true;
      } else spellModifiersAreValid = true;

      if (bonuses.value?.cantrips && Object.entries(bonuses.value?.cantrips)?.length > 0) {
        if (bonuses.value?.cantrips.amount === 0) cantripsAreValid = true;
      } else cantripsAreValid = true;

      if (bonuses.value?.level1Spells && Object.entries(bonuses.value?.level1Spells)?.length > 0) {
        if (bonuses.value?.level1Spells.amount === 0) level1SpellsAreValid = true;
      } else level1SpellsAreValid = true;

      if (bonuses.value?.tools && Object.entries(bonuses.value?.tools)?.length > 0) {
        if (bonuses.value?.tools.amount === 0) toolsAreValid = true;
      } else toolsAreValid = true;

      if (bonuses.value?.armors && Object.entries(bonuses.value?.armors)?.length > 0) {
        if (bonuses.value?.armors.amount === 0) armorsAreValid = true;
      } else armorsAreValid = true;

      if (bonuses.value?.weapons && Object.entries(bonuses.value?.weapons)?.length > 0) {
        if (bonuses.value?.weapons.amount === 0) weaponsAreValid = true;
      } else weaponsAreValid = true;

      let equipmentListsValidity = [];
      this.bonuses?.equipment?.choices.forEach((choiceGroup) => {
        equipmentListsValidity.push(choiceGroup?.amount === 0);
      });
      equipmentListsValidity.forEach((validList) => {
        if (!validList) equipmentSelectionsAreValid = false;
      });

      this.$emit(
        'allBonusesSelected',
        landsAreValid &&
          fightingStylesAreValid &&
          favoredEnemiesAreValid &&
          enemyLanguagesAreValid &&
          favoredTerrainsAreValid &&
          dragonAncestorsAreValid &&
          hitPointsAreValid &&
          statsAreValid &&
          skillsAreValid &&
          expertisesAreValid &&
          spellModifiersAreValid &&
          cantripsAreValid &&
          level1SpellsAreValid &&
          toolsAreValid &&
          armorsAreValid &&
          weaponsAreValid &&
          equipmentSelectionsAreValid,
      );
    },
    closeModal() {
      this.showSpellData = false;
      this.displayedSpellData = {};
      this.$emit('updateSpellModalIsOpen', false);
    },
    filterEnemyLanguages() {
      if (this.bonuses?.favoredEnemies?.selected?.length > 0) {
        const selectedEnemy = this.bonuses.favoredEnemies.selected[0].toLowerCase();
        this.allowedEnemyLanguages = favoredEnemiesJSON.filter(
          (enemy) => enemy.id === selectedEnemy,
        )[0].languages;
        switch (selectedEnemy) {
          case 'beasts':
          case 'constructs':
          case 'oozes':
          case 'plants':
          case 'undead':
            this.bonuses.enemyLanguages.amount = 0;
            this.bonuses.enemyLanguages.selected = [];
            break;
          case 'celestials':
          case 'dragons':
          case 'elementals':
          case 'fey':
          case 'giants':
            this.bonuses.enemyLanguages.amount = 0;
            this.bonuses.enemyLanguages.selected.push(this.allowedEnemyLanguages[0]);
            break;

          case 'aberrations':
          case 'fiends':
          case 'monstrosities':
            this.bonuses.enemyLanguages.amount = 1;
            break;
          default:
            break;
        }
      } else {
        if (this.bonuses?.enemyLanguages) {
          this.bonuses.enemyLanguages.amount = 0;
          this.bonuses.enemyLanguages.selected = [];
          this.allowedEnemyLanguages = [];
        }
      }
    },
    getAvailableItems(itemList, choiceGroups) {
      const itemLists = {
        all_armors: armorsJSON
          .filter((armor) => ![].concat.apply([], choiceGroups).includes(armor.name))
          .map((armor) => {
            armor.itemType = this.CONSTS.ARMOR;
            return armor;
          }),
        martial_weapons: weaponsJSON
          .filter(
            (weapon) =>
              weapon.weaponType === t('weapons.types.martial_melee') ||
              weapon.weaponType === t('weapons.types.martial_ranged'),
          )
          .filter((weapon) => ![].concat.apply([], choiceGroups).includes(weapon.name))
          .filter((weapon) => weapon.id !== 'shortsword_right' && weapon.id !== 'shortsword_left')
          .map((weapon) => {
            weapon.itemType = this.CONSTS.WEAPON;
            return weapon;
          }),
        musical_instruments: musicalInstrumentsJSON
          .filter((instrument) => ![].concat.apply([], choiceGroups).includes(instrument.name))
          .map((instrument) => instrument.name),
        simple_melee_weapons: weaponsJSON
          .filter((weapon) => weapon.weaponType === t('weapons.types.simple_melee'))
          .filter((weapon) => ![].concat.apply([], choiceGroups).includes(weapon.name))
          .filter(
            (weapon) =>
              weapon.id !== '2_daggers' &&
              weapon.id !== '2_handaxes' &&
              weapon.id !== '4_javelins' &&
              weapon.id !== '5_javelins',
          )
          .map((weapon) => {
            weapon.itemType = this.CONSTS.WEAPON;
            return weapon;
          }),
        simple_weapons: weaponsJSON
          .filter(
            (weapon) =>
              weapon.weaponType === t('weapons.types.simple_melee') ||
              weapon.weaponType === t('weapons.types.simple_ranged'),
          )
          .filter((weapon) => ![].concat.apply([], choiceGroups).includes(weapon.name))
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
          .map((weapon) => {
            weapon.itemType = this.CONSTS.WEAPON;
            return weapon;
          }),
      };

      // Filter the item choices so there are no duplicates from other choices arrays
      let fullItemList = [];
      if (itemList?.length > 1) {
        itemList.forEach((itemValue) => {
          if (itemLists[itemValue]) {
            choiceGroups.forEach((group) => {
              if (!isEqual(itemValue, group)) {
                group.forEach((item) => {
                  if (itemLists?.[itemValue]?.includes(item)) itemLists[itemValue].splice(item, 1);
                });
              }
            });
            fullItemList.push(itemLists[itemValue]);
          } else fullItemList.push(itemValue);
        });
      } else {
        if (itemLists[itemList]) {
          choiceGroups.forEach((group) => {
            group.forEach((item) => {
              for (let listItem = 0; listItem < itemLists?.[itemList].length; listItem++) {
                if (isEqual(itemLists[itemList][listItem], item))
                  itemLists[itemList].splice(listItem, 1);
              }
            });
          });
          fullItemList.push(itemLists[itemList]);
        }
      }

      let returnList = null;
      if (fullItemList.flat().length > 0) returnList = fullItemList.flat();
      else if (itemLists[itemList]) returnList = itemLists[itemList];
      else returnList = itemList;

      for (let item = 0; item < returnList.length; item++) {
        if (typeof returnList[item] === 'string') {
          weaponsJSON.forEach((weapon) => {
            if (returnList[item] === weapon.name) {
              returnList[item] = weapon;
              returnList[item].itemType = this.CONSTS.WEAPON;
            }
          });

          armorsJSON.forEach((armor) => {
            if (returnList[item] === armor.name) {
              returnList[item] = armor;
              returnList[item].itemType = this.CONSTS.ARMOR;
            }
          });
        }
      }

      return returnList;
    },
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
          t('weapons.types.simple_melee'),
          t('weapons.types.simple_ranged'),
        ],
        simple_melee: [t('weapons.types.simple_melee')],
        simple_ranged: [t('weapons.types.simple_ranged')],
        martial_weapons: [
          t('weapons.types.martial_melee'),
          t('weapons.types.martial_ranged'),
        ],
        martial_melee: [t('weapons.types.martial_melee')],
        martial_ranged: [t('weapons.types.martial_ranged')],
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
    openModalWithSpellData(spell) {
      this.displayedSpellData = spell;
      this.showSpellData = true;
      this.$emit('updateSpellModalIsOpen', true);
    },
    updateArmorSelections(armor) {
      if (this.bonuses?.armors?.selected?.includes(armor)) {
        this.bonuses.armors.selected.splice(this.bonuses.armors.selected.indexOf(armor), 1);
        this.bonuses.armors.amount++;
      } else {
        this.bonuses.armors.selected.push(armor);
        this.bonuses.armors.amount--;
      }
      this.checkIsValid();
    },
    updateDragonAncestorSelections(dragonAncestor) {
      if (this.bonuses?.dragonAncestors?.selected?.includes(dragonAncestor)) {
        this.bonuses.dragonAncestors.selected.splice(
          this.bonuses.dragonAncestors.selected.indexOf(dragonAncestor),
          1,
        );
        this.bonuses.dragonAncestors.amount++;
      } else {
        this.bonuses.dragonAncestors.selected.push(dragonAncestor);
        this.bonuses.dragonAncestors.amount--;
      }
      this.checkIsValid();
    },
    updateEnemyLanguageSelections(enemyLanguage) {
      if (this.bonuses?.enemyLanguages?.selected?.includes(enemyLanguage)) {
        this.bonuses.enemyLanguages.selected.splice(
          this.bonuses.enemyLanguages.selected.indexOf(enemyLanguage),
          1,
        );
        this.bonuses.enemyLanguages.amount++;
      } else {
        this.bonuses.enemyLanguages.selected.push(enemyLanguage);
        this.bonuses.enemyLanguages.amount--;
      }
      this.checkIsValid();
    },
    updateEquipmentSelections(choice, choicesGroupIndex) {
      if (this.bonuses?.equipment?.choices?.[choicesGroupIndex]?.selected?.includes(choice)) {
        this.bonuses.equipment.choices[choicesGroupIndex].selected.splice(
          this.bonuses.equipment.choices[choicesGroupIndex].selected.indexOf(choice),
          1,
        );
        this.bonuses.equipment.choices[choicesGroupIndex].amount++;
      } else {
        this.bonuses.equipment.choices[choicesGroupIndex].selected.push(choice);
        this.bonuses.equipment.choices[choicesGroupIndex].amount--;
      }
      this.checkIsValid();
    },
    updateExpertiseSelections(expertise) {
      if (this.bonuses?.expertises?.selected?.includes(expertise)) {
        this.bonuses.expertises.selected.splice(
          this.bonuses.expertises.selected.indexOf(expertise),
          1,
        );
        this.bonuses.expertises.amount++;
      } else {
        this.bonuses.expertises.selected.push(expertise);
        this.bonuses.expertises.amount--;
      }
      this.checkIsValid();
    },
    updateFavoredEnemySelections(favoredEnemy) {
      if (this.bonuses?.favoredEnemies?.selected?.includes(favoredEnemy)) {
        this.bonuses.favoredEnemies.selected.splice(
          this.bonuses.favoredEnemies.selected.indexOf(favoredEnemy),
          1,
        );
        this.bonuses.favoredEnemies.amount++;
      } else {
        this.bonuses.favoredEnemies.selected.push(favoredEnemy);
        this.bonuses.favoredEnemies.amount--;
      }
      this.filterEnemyLanguages();
      this.checkIsValid();
    },
    updateFavoredTerrainSelections(favoredTerrain) {
      if (this.bonuses?.favoredTerrains?.selected?.includes(favoredTerrain)) {
        this.bonuses.favoredTerrains.selected.splice(
          this.bonuses.favoredTerrains.selected.indexOf(favoredTerrain),
          1,
        );
        this.bonuses.favoredTerrains.amount++;
      } else {
        this.bonuses.favoredTerrains.selected.push(favoredTerrain);
        this.bonuses.favoredTerrains.amount--;
      }
      this.checkIsValid();
    },
    updateFightingStyleSelections(fightingStyle) {
      if (this.bonuses?.fightingStyles?.selected?.includes(fightingStyle)) {
        this.bonuses.fightingStyles.selected.splice(
          this.bonuses.fightingStyles.selected.indexOf(fightingStyle),
          1,
        );
        this.bonuses.fightingStyles.amount++;
      } else {
        this.bonuses.fightingStyles.selected.push(fightingStyle);
        this.bonuses.fightingStyles.amount--;
      }
      this.checkIsValid();
    },
    updateHitPointSelections(hitPoint) {
      if (this.bonuses?.hitPoints?.selected?.includes(hitPoint)) {
        this.bonuses.hitPoints.selected.splice(
          this.bonuses.hitPoints.selected.indexOf(hitPoint),
          1,
        );
        this.bonuses.hitPoints.amount++;
      } else {
        this.bonuses.hitPoints.selected.push(hitPoint);
        this.bonuses.hitPoints.amount--;
      }
      this.checkIsValid();
    },
    updateLandSelections(land) {
      if (this.bonuses?.lands?.selected?.includes(land)) {
        this.bonuses.lands.selected.splice(this.bonuses.lands.selected.indexOf(land), 1);
        this.bonuses.lands.amount++;
      } else {
        this.bonuses.lands.selected.push(land);
        this.bonuses.lands.amount--;
      }
      this.checkIsValid();
    },
    updateSpellModifierSelections(spellModifier) {
      if (this.bonuses?.spellModifiers?.selected?.includes(spellModifier)) {
        this.bonuses.spellModifiers.selected.splice(
          this.bonuses.spellModifiers.selected.indexOf(spellModifier),
          1,
        );
        this.bonuses.spellModifiers.amount++;
      } else {
        this.bonuses.spellModifiers.selected.push(spellModifier);
        this.bonuses.spellModifiers.amount--;
      }
      this.checkIsValid();
    },
    updateStatSelections(stat) {
      if (this.bonuses?.stats?.selected?.includes(stat)) {
        this.bonuses.stats.selected.splice(this.bonuses.stats.selected.indexOf(stat), 1);
        this.bonuses.stats.amount++;
      } else {
        this.bonuses.stats.selected.push(stat);
        this.bonuses.stats.amount--;
      }
      this.checkIsValid();
    },
    updateSkillSelections(skill) {
      if (this.bonuses?.skills?.selected?.includes(skill)) {
        this.bonuses.skills.selected.splice(this.bonuses.skills.selected.indexOf(skill), 1);
        this.bonuses.skills.amount++;

        if (this.bonuses?.expertises?.selected?.includes(skill)) {
          this.bonuses.expertises.selected.splice(
            this.bonuses.expertises.selected.indexOf(skill),
            1,
          );
          this.bonuses.expertises.amount++;
        }
      } else {
        this.bonuses.skills.selected.push(skill);
        this.bonuses.skills.amount--;
      }
      this.checkIsValid();
    },
    updateSpellSelections(type) {
      if (this.bonuses?.[type]?.selected?.includes(this.displayedSpellData)) {
        this.bonuses[type].selected.splice(
          this.bonuses[type].selected.indexOf(this.displayedSpellData),
          1,
        );
        this.bonuses[type].amount++;
      } else {
        this.bonuses[type].selected.push(this.displayedSpellData);
        this.bonuses[type].amount--;
      }
      this.showSpellData = false;
      this.$emit('updateSpellModalIsOpen', false);
      this.checkIsValid();
    },
    updateToolSelections(tool) {
      if (this.bonuses?.tools?.selected?.includes(tool)) {
        this.bonuses.tools.selected.splice(this.bonuses.tools.selected.indexOf(tool), 1);
        this.bonuses.tools.amount++;
      } else {
        this.bonuses.tools.selected.push(tool);
        this.bonuses.tools.amount--;
      }
      this.checkIsValid();
    },
    updateWeaponSelections(weapon) {
      if (this.bonuses?.weapons?.selected?.includes(weapon)) {
        this.bonuses.weapons.selected.splice(this.bonuses.weapons.selected.indexOf(weapon), 1);
        this.bonuses.weapons.amount++;
      } else {
        this.bonuses.weapons.selected.push(weapon);
        this.bonuses.weapons.amount--;
      }
      this.checkIsValid();
    },
  },
};
</script> -->

<script lang="ts" setup>
import { computed, onBeforeMount, ref } from 'vue';
import { useI18n } from 'vue-i18n';
// import { isEqual } from 'lodash';

// import armorsJSON from '@/dataJSON/armorsJSON';
import cantripsJSON from '@/dataJSON/spellsJSON/cantripsJSON';
import favoredEnemiesJSON from '@/dataJSON/favoredEnemiesJSON';
// import favoredTerrainsJSON from '@/dataJSON/favoredTerrainsJSON';
// import level1JSON from '@/dataJSON/spellsJSON/level1JSON';
// import musicalInstrumentsJSON from '@/dataJSON/musicalInstrumentsJSON';
// import skillsJSON from '@/dataJSON/skillsJSON';
// import statsJSON from '@/dataJSON/statsJSON';
// import weaponsJSON from '@/dataJSON/weaponsJSON';

// import ArmorDisplay from '@/components/general/ArmorDisplay.vue';
// import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
// import PackDisplay from '@/components/general/PackDisplay.vue';
// import SpellData from '@/components/spellLibrary/SpellData.vue';
// import SpellDisplay from '@/components/general/SpellDisplay.vue';
// import WeaponDisplay from '@/components/general/WeaponDisplay.vue';

import type { Class, Spell } from '@/global-types';

export interface Props {
  classData: Class;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const { t } = useI18n();

const allowedEnemyLanguages = ref([]);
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
const CONSTS = {
  ARMOR: 'armor',
  WEAPON: 'weapon',
};
const showSpellData = ref(false);

const bonuses = computed(() => {
  return componentProps.classData?.bonuses || {};
});

onBeforeMount(() => {
  // ! TODO: Remove this example
  // if (bonuses.value?.artisanTools?.choices[0] === 'all')
  //   bonuses.value.artisanTools.choices = artisanToolsJSON.map((tool) => tool.name);

  if (bonuses.value?.enemyLanguages?.choices[0] === 'all') {
    const langs = favoredEnemiesJSON.map((enemy) => enemy.languages);
    const langsConcat = ([] as string[]).concat(...langs);
    const uniqueLangs = [...new Set(langsConcat)];
    bonuses.value.enemyLanguages.choices = uniqueLangs;
  }

  if (bonuses.value?.cantrips?.amount) {
    const allowedCantrips: Spell[] = [];
    if (componentProps.classData?.classFeatures?.availableSpells?.cantrips?.length) {
      cantripsJSON.forEach((cantrip: Spell) => {
        componentProps.classData?.classFeatures?.availableSpells?.cantrips?.forEach((choice) => {
          if (choice === cantrip.id) {
            cantrip.level = 'cantrip';
            allowedCantrips.push(cantrip);
          }
        });
      });
    }
    bonuses.value.cantrips.choices = allowedCantrips;
  }
});
</script>

<template>
  <!-- <div class="bonus-selections" :class="{ 'class-selected': selectedClass.id }"> -->
  <div class="bonus-selections">
    <div class="input-area">
      <label for="custom-class-input">
        {{ $t('character_creation.classes.modal.inputs.class') }}
      </label>
      <!-- <input
        id="custom-class-input"
        v-model="componentProps.classData.name"
        @input="checkIsValid"
      /> -->
    </div>

    <h1 class="bonus-header card-header">
      {{ $t('general_labels.select_bonus') }}
    </h1>

    <!-- ! TODO: Make sure there are no extra ?. -->
    <!-- <div v-if="bonuses.value?.lands && bonuses.value?.lands.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.lands.amount }}
        {{ $t('general_labels.land', bonuses.value?.lands.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.druid.land') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(land, landIndex) in bonuses.value?.lands.choices"
          :id="`land-bonus-${landIndex}`"
          :key="`land-bonus-${landIndex}`"
          class="bonus-item card pack-item land-item"
          :class="{ selected: bonuses.value?.lands.selected.includes(land) }"
          :title="`${$t(`character_creation.classes.druid.lands.${land}.title`)} ${$t(
            'character_creation.classes.modal.buttons.titles.land_bonus',
          )}`"
          :disabled="!bonuses.value?.lands.selected.includes(land) && bonuses.value?.lands.amount === 0"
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
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.fightingStyles && bonuses.value?.fightingStyles.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.fightingStyles.amount }}
        {{ $t('general_labels.fighting_style', bonuses.value?.fightingStyles.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.fighter.fighting_style') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(fightingStyle, fightingStyleIndex) in bonuses.value?.fightingStyles.choices"
          :id="`fighting-style-bonus-${fightingStyleIndex}`"
          :key="`fighting-style-bonus-${fightingStyleIndex}`"
          class="bonus-item card fighting-style-item"
          :class="{
            selected: bonuses.value?.fightingStyles.selected.includes(fightingStyle),
          }"
          :title="`${$t(
            `character_creation.classes.fighter.fighting_styles.${fightingStyle}.title`,
          )} ${$t('character_creation.classes.modal.buttons.titles.fighting_style_bonus')}`"
          :disabled="
            !bonuses.value?.fightingStyles.selected.includes(fightingStyle) &&
            bonuses.value?.fightingStyles.amount === 0
          "
          @click="updateFightingStyleSelections(fightingStyle)"
        >
          <p class="class-feature-title">
            {{ $t(`character_creation.classes.fighter.fighting_styles.${fightingStyle}.title`) }}
          </p>
          <p class="class-feature-description">
            {{
              $t(`character_creation.classes.fighter.fighting_styles.${fightingStyle}.description`)
            }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.favoredEnemies && bonuses.value?.favoredEnemies.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.favoredEnemies.amount }}
        {{ $t('general_labels.favored_enemy', bonuses.value?.favoredEnemies.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.ranger.favored_enemy.subheader') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(favoredEnemy, favoredEnemyIndex) in bonuses.value?.favoredEnemies.choices"
          :id="`favored-enemy-bonus-${favoredEnemyIndex}`"
          :key="`favored-enemy-bonus-${favoredEnemyIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.value?.favoredEnemies.selected.includes(favoredEnemy),
          }"
          :title="`${favoredEnemy} ${$t(
            'character_creation.classes.modal.buttons.titles.favored_enemy',
          )}`"
          :disabled="
            !bonuses.value?.favoredEnemies.selected.includes(favoredEnemy) &&
            bonuses.value?.favoredEnemies.amount === 0
          "
          @click="updateFavoredEnemySelections(favoredEnemy)"
        >
          <p class="bonus-item-label favored-enemy-bonus-item-label">
            {{ favoredEnemy }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- ! TODO: Should this if be "enemyLanguages"? -->
    <!-- <div v-if="bonuses.value?.favoredEnemies && bonuses.value?.favoredEnemies.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.enemyLanguages.amount }}
        {{ $t('general_labels.enemy_language', bonuses.value?.enemyLanguages.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.ranger.enemy_languages') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(enemyLanguage, enemyLanguageIndex) in bonuses.value?.enemyLanguages.choices"
          :id="`enemy-languages-bonus-${enemyLanguageIndex}`"
          :key="`enemy-languages-bonus-${enemyLanguageIndex}`"
          class="bonus-item bonus-item-large card"
          :class="{
            selected: bonuses.value?.enemyLanguages.selected.includes(enemyLanguage),
          }"
          :title="`${enemyLanguage} ${$t(
            'character_creation.classes.modal.buttons.titles.enemy_languages',
          )}`"
          :disabled="
            (!bonuses.value?.enemyLanguages.selected.includes(enemyLanguage) &&
              bonuses.value?.enemyLanguages.amount === 0) ||
            !allowedEnemyLanguages.includes(enemyLanguage)
          "
          @click="updateEnemyLanguageSelections(enemyLanguage)"
        >
          <LanguageDisplay
            class="bonus-item-label enemy-language-bonus-item-label"
            :language="enemyLanguage"
            hasWrapper
          />
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.favoredTerrains && bonuses.value?.favoredTerrains.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.favoredTerrains.amount }}
        {{ $t('general_labels.favored_terrain', bonuses.value?.favoredTerrains.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.ranger.favored_terrain.subheader') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(favoredTerrain, favoredTerrainIndex) in bonuses.value?.favoredTerrains.choices"
          :id="`favored-terrain-bonus-${favoredTerrainIndex}`"
          :key="`favored-terrain-bonus-${favoredTerrainIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.value?.favoredTerrains.selected.includes(favoredTerrain),
          }"
          :title="`${favoredTerrain} ${$t(
            'character_creation.classes.modal.buttons.titles.favored_terrain',
          )}`"
          :disabled="
            !bonuses.value?.favoredTerrains.selected.includes(favoredTerrain) &&
            bonuses.value?.favoredTerrains.amount === 0
          "
          @click="updateFavoredTerrainSelections(favoredTerrain)"
        >
          <p class="bonus-item-label">
            {{ favoredTerrain }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.dragonAncestors && bonuses.value?.dragonAncestors.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.dragonAncestors.amount }}
        {{ $t('general_labels.dragon_ancestor', bonuses.value?.dragonAncestors.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.sorcerer.dragon_ancestor.subheader') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(dragonAncestor, dragonAncestorIndex) in bonuses.value?.dragonAncestors.choices"
          :id="`dragon-ancestor-bonus-${dragonAncestorIndex}`"
          :key="`dragon-ancestor-bonus-${dragonAncestorIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.value?.dragonAncestors.selected.includes(dragonAncestor),
          }"
          :title="`${dragonAncestor.dragon} ${$t(
            'character_creation.classes.modal.buttons.titles.dragon_ancestor',
          )}`"
          :disabled="
            !bonuses.value?.dragonAncestors.selected.includes(dragonAncestor) &&
            bonuses.value?.dragonAncestors.amount === 0
          "
          @click="updateDragonAncestorSelections(dragonAncestor)"
        >
          <p class="bonus-item-label-large">
            {{ dragonAncestor.dragon }}
          </p>
          <p class="bonus-item-label">
            {{ dragonAncestor.damageType }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.hitPoints && bonuses.value?.hitPoints.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.hitPoints.amount }}
        {{ $t('character_creation.classes.labels.hit_points_value') }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.labels.hit_points_value_subheader') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(hitPoint, hitPointIndex) in bonuses.value?.hitPoints.choices"
          :id="`hit-point-bonus-${hitPointIndex}`"
          :key="`hit-point-bonus-${hitPointIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.value?.hitPoints.selected.includes(hitPoint) }"
          :title="`${hitPoint} ${$t(
            'character_creation.classes.modal.buttons.titles.hit_point_bonus',
          )}`"
          :disabled="
            !bonuses.value?.hitPoints.selected.includes(hitPoint) && bonuses.value?.hitPoints.amount === 0
          "
          @click="updateHitPointSelections(hitPoint)"
        >
          <p class="bonus-item-number">
            {{ hitPoint }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.stats && bonuses.value?.stats.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.stats.amount }}
        {{ $t('general_labels.stat_proficiency', bonuses.value?.stats.amount) }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(stat, statIndex) in bonuses.value?.stats.choices"
          :id="`stat-bonus-${statIndex}`"
          :key="`stat-bonus-${statIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.value?.stats.selected.includes(stat) }"
          :title="`${stat} ${$t('character_creation.classes.modal.buttons.titles.stat_bonus')}`"
          :disabled="!bonuses.value?.stats.selected.includes(stat) && bonuses.value?.stats.amount === 0"
          @click="updateStatSelections(stat)"
        >
          <p class="bonus-item-label">
            {{ stat }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.skills && bonuses.value?.skills.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.skills.amount }}
        {{ $t('general_labels.skill_proficiency', bonuses.value?.skills.amount) }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(skill, skillIndex) in bonuses.value?.skills.choices"
          :id="`skill-bonus-${skillIndex}`"
          :key="`skill-bonus-${skillIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.value?.skills.selected.includes(skill) }"
          :title="`${skill} ${$t('character_creation.classes.modal.buttons.titles.skill_bonus')}`"
          :disabled="!bonuses.value?.skills.selected.includes(skill) && bonuses.value?.skills.amount === 0"
          @click="updateSkillSelections(skill)"
        >
          <p class="bonus-item-label skill-bonus-item-label">
            {{ skill }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.expertises && bonuses.value?.expertises.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.expertises.amount }}
        {{ $t('general_labels.expertise', bonuses.value?.expertises.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.rogue.expertise.subheader_1') }}
      </h2>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.rogue.expertise.subheader_2') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(expertise, expertiseIndex) in bonuses.value?.expertises.choices"
          :id="`expertise-bonus-${expertiseIndex}`"
          :key="`expertise-bonus-${expertiseIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.value?.expertises.selected.includes(expertise) }"
          :title="`${expertise} ${$t(
            'character_creation.classes.modal.buttons.titles.expertise_bonus',
          )}`"
          :disabled="
            (!bonuses.value?.expertises.selected.includes(expertise) && bonuses.value?.expertises.amount === 0) ||
            (!bonuses.value?.skills.selected.includes(expertise) && expertiseIndex !== 0)
          "
          @click="updateExpertiseSelections(expertise)"
        >
          <p class="bonus-item-label expertise-bonus-item-label">
            {{ expertise }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.spellModifiers && bonuses.value?.spellModifiers.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.spellModifiers.amount }}
        {{ $t('general_labels.spell_modifier', bonuses.value?.spellModifiers.amount) }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t('character_creation.classes.labels.spell_modifier') }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(spellModifier, spellModifierIndex) in bonuses.value?.spellModifiers.choices"
          :id="`spell-modifier-bonus-${spellModifierIndex}`"
          :key="`spell-modifier-bonus-${spellModifierIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.value?.spellModifiers.selected.includes(spellModifier),
          }"
          :title="`${spellModifier} ${$t(
            'character_creation.classes.modal.buttons.titles.spell_modifier_bonus',
          )}`"
          :disabled="
            !bonuses.value?.spellModifiers.selected.includes(spellModifier) &&
            bonuses.value?.spellModifiers.amount === 0
          "
          @click="updateSpellModifierSelections(spellModifier)"
        >
          <p class="bonus-item-label">
            {{ spellModifier }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.cantrips && bonuses.value?.cantrips.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.cantrips.amount }}
        {{ $t('general_labels.cantrip', bonuses.value?.cantrips.amount) }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(cantrip, cantripIndex) in bonuses.value?.cantrips.choices"
          :id="`cantrip-bonus-${cantripIndex}`"
          :key="`cantrip-bonus-${cantripIndex}`"
          class="bonus-item spell-item card"
          :class="{ selected: bonuses.value?.cantrips.selected.includes(cantrip) }"
          :title="`${cantrip.name} ${$t(
            'character_creation.classes.modal.buttons.titles.cantrip_bonus',
          )}`"
          :disabled="!bonuses.value?.cantrips.selected.includes(cantrip) && bonuses.value?.cantrips.amount === 0"
          @click="openModalWithSpellData(cantrip)"
        >
          <SpellDisplay :spell="cantrip" :learnedSpellIDs="selectedCantripIDs" hasWrapper />
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.level1Spells && bonuses.value?.level1Spells.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.level1Spells.amount }}
        {{ $t('general_labels.level_1_spell', bonuses.value?.level1Spells.amount) }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(level1Spell, level1SpellIndex) in bonuses.value?.level1Spells.choices"
          :id="`level-1-spell-bonus-${level1SpellIndex}`"
          :key="`level-1-spell-bonus-${level1SpellIndex}`"
          class="bonus-item spell-item card"
          :class="{
            selected: bonuses.value?.level1Spells.selected.includes(level1Spell),
          }"
          :title="`${level1Spell.name} ${$t(
            'character_creation.classes.modal.buttons.titles.level_1_spell_bonus',
          )}`"
          :disabled="
            !bonuses.value?.level1Spells.selected.includes(level1Spell) &&
            bonuses.value?.level1Spells.amount === 0
          "
          @click="openModalWithSpellData(level1Spell)"
        >
          <SpellDisplay :spell="level1Spell" :learnedSpellIDs="selectedLevel1SpellIDs" hasWrapper />
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.tools && bonuses.value?.tools.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ tools.amount }}
        {{ $t('general_labels.tool_proficiency', tools.amount) }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(tool, toolIndex) in tools.choices"
          :id="`tool-bonus-${toolIndex}`"
          :key="`tool-bonus-${toolIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.tools.selected.includes(tool) }"
          :title="`${tool} ${$t('character_creation.classes.modal.buttons.titles.tool_bonus')}`"
          :disabled="!bonuses.tools.selected.includes(tool) && bonuses.tools.amount === 0"
          @click="updateToolSelections(tool)"
        >
          <p class="bonus-item-label">{{ tool }}</p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.armors && bonuses.value?.armors.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.armors.amount }}
        {{ $t('general_labels.armor_proficiency', bonuses.value?.armors.amount) }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(armor, armorIndex) in bonuses.value?.armors.choices"
          :id="`armor-bonus-${armorIndex}`"
          :key="`armor-bonus-${armorIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.value?.armors.selected.includes(armor) }"
          :title="`${armor} ${$t('character_creation.classes.modal.buttons.titles.armor_bonus')}`"
          :disabled="!bonuses.value?.armors.selected.includes(armor) && bonuses.value?.armors.amount === 0"
          @click="updateArmorSelections(armor)"
        >
          <p class="bonus-item-label">
            {{ armor }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.weapons && bonuses.value?.weapons.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.value?.weapons.amount }}
        {{ $t('general_labels.weapon_proficiency', bonuses.value?.weapons.amount) }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(weapon, weaponIndex) in bonuses.value?.weapons.choices"
          :id="`weapon-bonus-${weaponIndex}`"
          :key="`weapon-bonus-${weaponIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.value?.weapons.selected.includes(weapon) }"
          :title="`${weapon} ${$t('character_creation.classes.modal.buttons.titles.weapon_bonus')}`"
          :disabled="!bonuses.value?.weapons.selected.includes(weapon) && bonuses.value?.weapons.amount === 0"
          @click="updateWeaponSelections(weapon)"
        >
          <p class="bonus-item-label">
            {{ weapon }}
          </p>
        </button>
      </div>
    </div> -->

    <!-- <div v-if="bonuses.value?.equipment && bonuses.value?.equipment.choices" class="bonus-section">
      <div
        v-for="(choice, equipmentIndex) in bonuses.value?.equipment.choices"
        :key="`equipment-choice-${equipmentIndex}`"
        class="bonus-section-loop"
      >
        <h1 class="card-subheader">
          {{ $t('general_labels.choose') }}
          {{ choice.amount }}
          {{ $t('general_labels.equipment_item', choice.amount) }}
        </h1>
        <div
          v-for="(itemGroup, choiceIndex) in choice.choices"
          :key="`equipment-item-group-${choiceIndex}`"
          class="bonus-item-area item-group-area"
          :class="{
            'item-group-area-or': choiceIndex < choice.choices.length - 1,
          }"
        >
          <div class="sub-area">
            <button
              v-for="(item, itemIndex) in getAvailableItems(itemGroup, choice.choices)"
              :id="`equipment-bonus-${itemIndex}`"
              :key="`equipment-item-${itemIndex}`"
              class="bonus-item card"
              :class="{
                selected: choice.selected.includes(item),
                'armor-item': item.itemType && item.itemType === CONSTS.ARMOR,
                'weapon-item': item.itemType && item.itemType === CONSTS.WEAPON,
                'pack-item': checkIsAPack(itemGroup),
              }"
              :title="`${
                item.pack ? $t(`packs.${item.pack}.title`) : item.name ? item.name : item
              } ${$t('character_creation.classes.modal.buttons.titles.general')}`"
              :disabled="!choice.selected.includes(item) && choice.amount === 0"
              @click="updateEquipmentSelections(item, bonuses.value?.equipment.choices.indexOf(choice))"
            >
              <ArmorDisplay
                v-if="item.itemType && item.itemType === CONSTS.ARMOR"
                :armorData="item"
                :proficient="isArmorProficient(item)"
                hasWrapper
              />
              <WeaponDisplay
                v-else-if="item.itemType && item.itemType === CONSTS.WEAPON"
                :weaponData="item"
                :proficient="isWeaponProficient(item)"
                hasWrapper
              />
              <PackDisplay v-else-if="checkIsAPack(itemGroup)" :pack="item.pack" hasWrapper />
              <p v-else class="bonus-item-label">
                {{ item }}
              </p>
            </button>
          </div>
          <p v-if="choiceIndex < choice.choices.length - 1" class="equipment-or">
            {{ $t('general_labels.or').toUpperCase() }}
          </p>
        </div>
      </div>
    </div> -->

    <!-- <div v-if="showSpellData" id="spell-data-modal" class="modal">
      <div id="spell-data-card" class="card">
        <div id="spell-data-header-area">
          <h1 id="spell-data-header" class="card-header">
            {{ displayedSpellData.name }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('spell_library.buttons.titles.close')"
            @click="closeModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="spell-data-body-area">
          <SpellData :spellData="displayedSpellData" />
        </div>

        <div id="spell-data-footer-area" class="card-footer">
          <button
            v-if="!bonuses[displayedSpellData.level].selected.includes(displayedSpellData)"
            id="learn-spell-button"
            class="primary-button"
            :title="$t('spell_library.buttons.titles.learn_spell')"
            @click="updateSpellSelections(displayedSpellData.level)"
          >
            {{ $t('spell_library.buttons.learn_spell') }}
          </button>
          <button
            v-else
            id="unlearn-spell-button"
            class="red-button"
            :title="$t('spell_library.buttons.titles.forget_spell')"
            @click="updateSpellSelections(displayedSpellData.level)"
          >
            {{ $t('spell_library.buttons.forget_spell') }}
          </button>
        </div>
      </div>
    </div> -->
  </div>
</template>

<style lang="scss" scoped>
// .input-area {
//   width: 90%;
//   padding: 0 32px;
// }

// .bonus-item-area {
//   display: flex;
//   flex-wrap: wrap;
//   justify-content: center;
//   padding-bottom: 24px;

//   .bonus-item {
//     height: 150px;
//     width: 150px;
//     margin: 8px;
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     background: var(--primary-color);
//     border: solid 4px transparent;
//     position: relative;
//     transition-duration: 0.3s;
//     cursor: pointer;

//     &:disabled {
//       background: $disabled;
//       color: $global-white;
//       cursor: default !important;
//       border: solid 4px transparent !important;
//       box-shadow: none !important;
//       pointer-events: none;

//       ::v-deep .spell-icon {
//         color: var(--primary-text-color);
//       }
//     }

//     &:hover {
//       background: var(--primary-color-lighter);
//       border: solid 4px var(--secondary-text-color);
//     }

//     .bonus-item-label {
//       text-align: center;
//       font-size: 18px;
//     }

//     .bonus-item-label-large {
//       text-align: center;
//       font-size: 24px;
//       margin: 0;
//     }
//     .bonus-item-number {
//       text-align: center;
//       font-size: 48px;
//       margin: 0;
//     }
//   }
//   .bonus-item-large {
//     height: 207px !important;
//     width: 207px !important;
//     margin: 12px;
//   }
//   .land-item {
//     .pack-items-list {
//       overflow: auto;
//       max-height: 80% !important;
//     }
//   }
//   .fighting-style-item {
//     height: 225px;
//     width: 225px;

//     .class-feature-title {
//       margin: 0;
//       padding-bottom: 16px;
//     }

//     .class-feature-description {
//       font-size: 24px;
//       font-weight: normal;
//       overflow: auto;
//       margin: auto;
//       padding-right: 8px;
//     }
//     ::-webkit-scrollbar-thumb {
//       background: rgba(white, 0.7);
//     }
//   }
//   .spell-item {
//     height: 175px !important;
//     width: 175px !important;
//   }
//   .armor-item,
//   .weapon-item {
//     height: auto;
//     width: auto;
//     padding-top: 0;
//   }
//   .pack-item {
//     height: 282px !important;
//     width: 232px !important;
//     position: relative;

//     .pack-div {
//       height: 100%;

//       .class-feature-title {
//         font-size: 28px;
//         margin: 0 12px 4px 12px;
//       }

//       .pack-items-list {
//         overflow: auto;
//         max-height: 70%;
//         margin-top: 16px;

//         ul {
//           margin: 0;
//           padding-left: 24px;
//           padding-right: 8px;

//           li {
//             text-align: left;
//             font-size: 20px;
//             font-weight: normal;
//           }
//         }
//       }
//       ::-webkit-scrollbar-thumb {
//         background: rgba(white, 0.7);
//       }
//     }
//   }
//   .selected {
//     border: solid 4px var(--secondary-text-color);
//   }
// }
// .item-group-area {
//   display: flex;
//   flex-wrap: wrap;
//   flex-direction: column;
//   justify-content: center;
//   align-items: center;
//   padding-bottom: 24px;

//   .sub-area {
//     display: flex;
//     flex-wrap: wrap;
//     justify-content: center;
//     align-items: center;
//   }

//   .equipment-or {
//     font-size: 22px;
//     font-weight: bold;
//     color: $global-dark;
//   }
// }
// .item-group-area-or {
//   padding-bottom: 0;
// }

// #spell-data-card {
//   width: 70%;
//   max-height: 80%;

//   #spell-data-header-area {
//     display: flex;
//     justify-content: flex-end;
//     align-items: center;

//     .card-header {
//       width: 100%;
//       margin-right: -48px;
//     }

//     .close-modal-button {
//       align-self: flex-start;
//     }
//   }

//   #spell-data-body-area {
//     overflow: auto;
//   }
// }

// .mini-subheader {
//   font-size: 24px;
//   text-align: center;
//   width: 70%;
//   margin: -16px auto 24px auto;
// }

// .class-selected {
//   .bonus-item {
//     pointer-events: none;
//   }
// }

// @media (max-width: $phone) {
//   .input-area {
//     width: 70%;
//     padding: 0 16px;
//   }
// }
</style>
