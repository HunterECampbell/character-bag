<!-- <script>
export default {
  computed: {
    general() {
      return this.bonuses?.general;
    },
    languages() {
      let choices = [];
      if (this.bonuses?.languages) {
        if (this.bonuses.languages?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.languages.choices = this.racialData.racialTraits?.languages
            ? languagesJSON
                .filter(
                  (lang) =>
                    !this.racialData.racialTraits.languages.includes(lang.name) &&
                    lang.id !== 'druidic' &&
                    lang.id !== 'thieves_cant',
                )
                .map((lang) => lang.name)
            : languagesJSON.map((lang) => lang.name);
        }
        choices = this.bonuses.languages;
      }
      return choices;
    },
    proficiencies() {
      let choices = [];
      if (this.bonuses?.proficiencies) {
        if (this.bonuses.proficiencies?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.proficiencies.choices = this.racialData.racialTraits?.proficiencies
            ? skillsJSON
                .map((skill) => skill.name)
                .concat(
                  weaponsJSON
                    .filter(
                      (weapon) =>
                        weapon.id !== 'shortsword_right' &&
                        weapon.id !== 'shortsword_left' &&
                        weapon.id !== '2_daggers' &&
                        weapon.id !== '10_darts' &&
                        weapon.id !== '2_handaxes' &&
                        weapon.id !== 'light_crossbow_20_bolts' &&
                        weapon.id !== '4_javelins' &&
                        weapon.id !== '5_javelins' &&
                        weapon.id !== 'shortbow_20_arrows' &&
                        weapon.id !== 'longbow_20_arrows',
                    )
                    .map((weapon) => {
                      weapon.bonusType = this.CONSTS.WEAPON;
                      return weapon;
                    }),
                  armorTypesJSON.map((armor) => armor.name),
                  artisanToolsJSON.map((tool) => tool.name),
                  gamingSetsJSON.map((set) => set.name),
                )
                .filter(
                  (proficiency) =>
                    !this.racialData.racialTraits.proficiencies.includes(proficiency),
                )
            : skillsJSON
                .map((skill) => skill.name)
                .concat(
                  weaponsJSON
                    .filter(
                      (weapon) =>
                        weapon.id !== 'shortsword_right' &&
                        weapon.id !== 'shortsword_left' &&
                        weapon.id !== '2_daggers' &&
                        weapon.id !== '10_darts' &&
                        weapon.id !== '2_handaxes' &&
                        weapon.id !== 'light_crossbow_20_bolts' &&
                        weapon.id !== '4_javelins' &&
                        weapon.id !== '5_javelins' &&
                        weapon.id !== 'shortbow_20_arrows' &&
                        weapon.id !== 'longbow_20_arrows',
                    )
                    .map((weapon) => {
                      weapon.bonusType = this.CONSTS.WEAPON;
                      return weapon;
                    }),
                  armorTypesJSON.map((armor) => armor.name),
                  artisanToolsJSON.map((tool) => tool.name),
                  gamingSetsJSON.map((set) => set.name),
                );
        } else if (
          this.bonuses.proficiencies?.choices?.[0] === 'all weapons, skills, and artisan tools'
        ) {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.proficiencies.choices = this.racialData.racialTraits?.proficiencies
            ? skillsJSON
                .map((skill) => skill.name)
                .concat(
                  weaponsJSON
                    .filter(
                      (weapon) =>
                        weapon.id !== 'shortsword_right' &&
                        weapon.id !== 'shortsword_left' &&
                        weapon.id !== '2_daggers' &&
                        weapon.id !== '10_darts' &&
                        weapon.id !== '2_handaxes' &&
                        weapon.id !== 'light_crossbow_20_bolts' &&
                        weapon.id !== '4_javelins' &&
                        weapon.id !== '5_javelins' &&
                        weapon.id !== 'shortbow_20_arrows' &&
                        weapon.id !== 'longbow_20_arrows',
                    )
                    .map((weapon) => {
                      weapon.bonusType = this.CONSTS.WEAPON;
                      return weapon;
                    }),
                  artisanToolsJSON.map((tool) => tool.name),
                )
                .filter(
                  (proficiency) =>
                    !this.racialData.racialTraits.proficiencies.includes(proficiency),
                )
            : armorTypesJSON.concat(
                weaponsJSON
                  .filter(
                    (weapon) =>
                      weapon.id !== 'shortsword_right' &&
                      weapon.id !== 'shortsword_left' &&
                      weapon.id !== '2_daggers' &&
                      weapon.id !== '10_darts' &&
                      weapon.id !== '2_handaxes' &&
                      weapon.id !== 'light_crossbow_20_bolts' &&
                      weapon.id !== '4_javelins' &&
                      weapon.id !== '5_javelins' &&
                      weapon.id !== 'shortbow_20_arrows' &&
                      weapon.id !== 'longbow_20_arrows',
                  )
                  .map((weapon) => {
                    weapon.bonusType = this.CONSTS.WEAPON;
                    return weapon;
                  }),
              );
        }
        choices = this.bonuses.proficiencies;
      }
      return choices;
    },
    skills() {
      let choices = [];
      if (this.bonuses?.skills) {
        if (this.bonuses.skills?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.skills.choices = skillsJSON.map((skill) => skill.name);
        }
        choices = this.bonuses.skills;
      }
      return choices;
    },
    stats() {
      let choices = [];
      if (this.bonuses?.stats) {
        if (this.bonuses.stats?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.stats.choices = statsJSON.map((stat) => stat.name);
        }
        choices = this.bonuses.stats;
      }
      return choices;
    },
  },
  methods: {
    decreaseSkillValue(skill) {
      if (!this.skills.selected[skill]) this.skills.selected[skill] = 0;
      this.skills.selected[skill]--;
      this.bonuses.value.skills.amount--;
      this.updateSkills = !this.updateSkills;
      this.checkIsValid();
    },
    increaseSkillValue(skill) {
      if (!this.skills.selected[skill]) this.skills.selected[skill] = 0;
      this.skills.selected[skill]++;
      this.bonuses.value.skills.amount++;
      this.updateSkills = !this.updateSkills;
      this.checkIsValid();
    },
    decreaseStatValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]--;
      this.bonuses.value?.stats.amount--;
      this.updateStats = !this.updateStats;
      this.checkIsValid();
    },
    increaseStatValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]++;
      this.bonuses.value?.stats.amount++;
      this.updateStats = !this.updateStats;
      this.checkIsValid();
    },
    updateProficiencySelections(proficiency) {
      if (this.bonuses.proficiencies.selected.includes(proficiency)) {
        this.bonuses.proficiencies.selected.splice(
          this.bonuses.proficiencies.selected.indexOf(proficiency),
          1,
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
</script> -->

<script lang="ts" setup>
import { computed, onBeforeMount, ref } from 'vue';
import { useCharacterCreationStore } from '@/stores/characterCreation';

import armorTypesJSON from '@/dataJSON/armorTypesJSON';
import artisanToolsJSON from '@/dataJSON/artisanToolsJSON';
import damageTypesJSON from '@/dataJSON/damageTypesJSON';
import gamingSetsJSON from '@/dataJSON/gamingSetsJSON';
import languagesJSON from '@/dataJSON/languagesJSON';
import skillsJSON from '@/dataJSON/skillsJSON';
import statsJSON from '@/dataJSON/statsJSON';
import weaponsJSON from '@/dataJSON/weaponsJSON';

// import GeneralDisplay from '@/components/general/GeneralDisplay.vue';
import GeneralTitleDisplay from '@/components/general/generalDisplays/GeneralTitleDisplay.vue';
import GeneralTitleListbodyDisplay from '@/components/general/generalDisplays/GeneralTitleListbodyDisplay.vue';
import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
// import SkillUpdater from '@/components/general/SkillUpdater.vue';
// import WeaponDisplay from '@/components/general/WeaponDisplay.vue';

import type { Race } from '@/global-types';

export interface Props {
  racialData: Race;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const characterCreationStore = useCharacterCreationStore();

const emit = defineEmits(['all-bonuses-selected']);

const CONSTS = {
  WEAPON: 'weapon',
};
const updateSkills = ref(false);
const updateStats = ref(false);

const bonuses = computed(() => {
  return componentProps.racialData?.bonuses || {};
});

onBeforeMount(() => {
  if (bonuses.value?.artisanTools?.choices[0] === 'all')
    bonuses.value.artisanTools.choices = artisanToolsJSON.map((tool) => tool.name);

  if (bonuses.value?.gamingSets?.choices[0] === 'all')
    bonuses.value.gamingSets.choices = gamingSetsJSON.map((set) => set.name);

  if (bonuses.value?.languages?.choices[0] === 'all')
    bonuses.value.languages.choices = languagesJSON.map((set) => set.id);

  if (bonuses.value?.skills?.selected && Object.values(bonuses.value?.skills?.selected).length > 0)
    bonuses.value.skills.amount -= Object.values(bonuses.value?.skills?.selected).length;

  if (bonuses.value?.stats?.selected && Object.values(bonuses.value?.stats?.selected).length > 0)
    bonuses.value.stats.amount -= Object.values(bonuses.value?.stats?.selected).length;

  checkIsValid();
});

const checkIsValid = () => {
  let skillsAreValid = false;
  let statsAreValid = false;
  let proficienciesAreValid = false;
  let artisanToolsAreValid = false;
  let gamingSetsAreValid = false;
  let languagesAreValid = false;
  let generalSelectionsAreValid = false;

  if (bonuses.value?.skills && Object.entries(bonuses.value?.skills).length > 0) {
    if (bonuses.value.skills.amount === 0) skillsAreValid = true;
  } else skillsAreValid = true;

  if (bonuses.value?.stats && Object.entries(bonuses.value?.stats).length > 0) {
    if (bonuses.value?.stats.amount === 0) statsAreValid = true;
  } else statsAreValid = true;

  if (bonuses.value?.proficiencies && Object.entries(bonuses.value?.proficiencies).length > 0) {
    if (bonuses.value?.proficiencies.amount === 0) proficienciesAreValid = true;
  } else proficienciesAreValid = true;

  if (bonuses.value?.artisanTools && Object.entries(bonuses.value?.artisanTools).length > 0) {
    if (bonuses.value?.artisanTools.amount === 0) artisanToolsAreValid = true;
  } else artisanToolsAreValid = true;

  if (bonuses.value?.gamingSets && Object.entries(bonuses.value?.gamingSets).length > 0) {
    if (bonuses.value?.gamingSets.amount === 0) gamingSetsAreValid = true;
  } else gamingSetsAreValid = true;

  if (bonuses.value?.languages && Object.entries(bonuses.value?.languages).length > 0) {
    if (bonuses.value?.languages.amount === 0) languagesAreValid = true;
  } else languagesAreValid = true;

  if (bonuses.value?.general && Object.entries(bonuses.value?.general).length > 0) {
    if (bonuses.value?.general.amount === 0) generalSelectionsAreValid = true;
  } else generalSelectionsAreValid = true;

  emit(
    'all-bonuses-selected',
    skillsAreValid &&
      statsAreValid &&
      proficienciesAreValid &&
      artisanToolsAreValid &&
      gamingSetsAreValid &&
      languagesAreValid &&
      generalSelectionsAreValid,
  );
};
const updateArtisanToolsSelections = (artisanTool: string) => {
  if (bonuses.value?.artisanTools?.selected && bonuses.value?.artisanTools?.amount >= 0) {
    if (bonuses.value.artisanTools.selected.includes(artisanTool)) {
      bonuses.value.artisanTools.selected.splice(
        bonuses.value.artisanTools.selected.indexOf(artisanTool),
        1,
      );
      bonuses.value.artisanTools.amount++;
    } else {
      bonuses.value.artisanTools.selected.push(artisanTool);
      bonuses.value.artisanTools.amount--;
    }
  }
  checkIsValid();
};
const updateGamingSetsSelections = (gamingSet: string) => {
  if (bonuses.value?.gamingSets?.selected && bonuses.value?.gamingSets?.amount >= 0) {
    if (bonuses.value.gamingSets?.selected.includes(gamingSet)) {
      bonuses.value.gamingSets.selected.splice(
        bonuses.value.gamingSets.selected.indexOf(gamingSet),
        1,
      );
      bonuses.value.gamingSets.amount++;
    } else {
      bonuses.value.gamingSets.selected.push(gamingSet);
      bonuses.value.gamingSets.amount--;
    }
  }
  checkIsValid();
};
const updateGeneralSelections = (item: { title: string; values: string[] }) => {
  if (bonuses.value?.general?.selected && bonuses.value?.general?.amount >= 0) {
    if (bonuses.value.general.selected.includes(item)) {
      bonuses.value.general.selected.splice(bonuses.value?.general.selected.indexOf(item), 1);
      bonuses.value.general.amount++;
    } else {
      bonuses.value.general.selected.push(item);
      bonuses.value.general.amount--;
    }
  }
  checkIsValid();
};
const updateLanguageSelections = (language: string) => {
  if (bonuses.value?.languages?.selected && bonuses.value?.languages?.amount >= 0) {
    if (bonuses.value.languages.selected.includes(language)) {
      bonuses.value.languages.selected.splice(
        bonuses.value.languages.selected.indexOf(language),
        1,
      );
      bonuses.value.languages.amount++;
    } else {
      bonuses.value.languages.selected.push(language);
      bonuses.value.languages.amount--;
    }
  }
  checkIsValid();
};
</script>

<template>
  <div
    class="bonus-selections"
    :class="{ 'race-selected': characterCreationStore.selectedRace?.id }"
  >
    <h1 class="bonus-header text-center">
      {{ $t('general_labels.select_bonus') }}
    </h1>

    <!-- <div v-if="stats && stats.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{
          racialData.id !== 'custom' ? stats.amount - bonuses.value?.stats.amount : $t('general_labels.your')
        }}
        {{ $t('general_labels.stat_bonus', stats.amount) }}
      </h2>
      <div :key="updateStats" class="bonus-item-area">
        <div
          v-for="(stat, index) in stats.choices"
          :id="`stat-bonus-${index}`"
          :key="`stat-bonus-${index}`"
          class="bonus-item-counter card"
          :class="{
            selected: stats.selected[stat.toLowerCase()] > 0,
            disabled:
              !stats.selected[stat.toLowerCase()] &&
              bonuses.value?.stats.amount === stats.amount &&
              racialData.id !== 'custom',
          }"
        >
          <SkillUpdater
            :skill="stat"
            :value="stats.selected[stat.toLowerCase()] || 0"
            :disabled="!stats.selected[stat.toLowerCase()] && bonuses.value?.stats.amount === stats.amount"
            :disabledMinus="
              stats.selected[stat.toLowerCase()] === -10 || !stats.selected[stat.toLowerCase()]
            "
            :disabledPlus="
              stats.selected[stat.toLowerCase()] === 10 || bonuses.value?.stats.amount === stats.amount
            "
            hasWrapper
            @decrement="decreaseStatValue(stat.toLowerCase())"
            @increment="increaseStatValue(stat.toLowerCase())"
          />
        </div>
      </div>
    </div> -->

    <!-- <div v-if="skills && skills.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{
          racialData.id !== 'custom' ? skills.amount - bonuses.value.skills.amount : $t('general_labels.your')
        }}
        {{ $t('general_labels.skill_bonus', skills.amount) }}
      </h2>
      <div :key="updateSkills" class="bonus-item-area">
        <div
          v-for="(skill, index) in skills.choices"
          :id="`skill-bonus-${index}`"
          :key="`skill-bonus-${index}`"
          class="bonus-item-counter card"
          :class="{
            selected: skills.selected[skill.toLowerCase()] > 0,
            disabled:
              !skills.selected[skill.toLowerCase()] &&
              bonuses.value.skills.amount === skills.amount &&
              racialData.id !== 'custom',
          }"
        >
          <SkillUpdater
            :skill="skill"
            :value="skills.selected[skill.toLowerCase()] || 0"
            :disabled="!skills.selected[skill.toLowerCase()] && skillUpdateCount === skills.amount"
            :disabledMinus="
              skills.selected[skill.toLowerCase()] === -10 || !skills.selected[skill.toLowerCase()]
            "
            :disabledPlus="
              skills.selected[skill.toLowerCase()] === 10 || skillUpdateCount === skills.amount
            "
            hasWrapper
            @decrement="decreaseSkillValue(skill.toLowerCase())"
            @increment="increaseSkillValue(skill.toLowerCase())"
          />
        </div>
      </div>
    </div> -->

    <!-- <div v-if="proficiencies && proficiencies.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ racialData.id !== 'custom' ? proficiencies.amount : $t('general_labels.your') }}
        {{ $t('general_labels.proficiency', proficiencies.amount) }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(proficiency, index) in proficiencies.choices"
          v-if="!proficiency.bonusType"
          :id="`proficiency-bonus-${index}`"
          :key="`proficiency-bonus-${index}`"
          class="bonus-item bonus-item-large card"
          :class="{
            selected: bonuses.proficiencies.selected.includes(proficiency),
          }"
          :title="`${proficiency} ${$t(
            'character_creation.races.modal.buttons.titles.proficiency_bonus',
          )}`"
          :disabled="
            racialData.id !== 'custom' &&
            !bonuses.proficiencies.selected.includes(proficiency) &&
            bonuses.proficiencies.amount === 0
          "
          @click="updateProficiencySelections(proficiency)"
        >
          <GeneralDisplay
            :label="proficiency"
            :proficient="bonuses.proficiencies.selected.includes(proficiency)"
            hasWrapper
            small
          />
        </button>
      </div>
      <div class="bonus-item-area weapon-bonus-item-area">
        <button
          v-for="(proficiency, index) in proficiencies.choices"
          v-if="proficiency.bonusType === CONSTS.WEAPON"
          :id="`proficiency-bonus-${index}`"
          :key="`proficiency-bonus-${index}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.proficiencies.selected.includes(proficiency),
            'weapon-proficiency': proficiency.bonusType === CONSTS.WEAPON,
          }"
          :title="`${proficiency.name} ${$t(
            'character_creation.races.modal.buttons.titles.proficiency_bonus',
          )}`"
          :disabled="
            racialData.id !== 'custom' &&
            !bonuses.proficiencies.selected.includes(proficiency) &&
            bonuses.proficiencies.amount === 0
          "
          @click="updateProficiencySelections(proficiency)"
        >
          <WeaponDisplay
            :weaponData="proficiency"
            :proficient="bonuses.proficiencies.selected.includes(proficiency)"
            hasWrapper
          />
        </button>
      </div>
    </div> -->

    <div v-if="bonuses.artisanTools && bonuses.artisanTools.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.artisanTools.amount }}
        {{ $t('general_labels.artisan_tool_proficiency', bonuses.artisanTools.amount) }}
      </h2>
      <div class="bonus-item-area">
        <GeneralTitleDisplay
          v-for="(artisanTool, index) in bonuses.artisanTools.choices"
          :id="`artisan-tool-bonus-${index}`"
          :key="`artisan-tools-bonus-${index}`"
          class="bonus-item"
          :class="{
            selected: bonuses.artisanTools.selected.includes(artisanTool),
          }"
          :disabled="
            !bonuses.artisanTools.selected.includes(artisanTool) &&
            bonuses.artisanTools.amount === 0
          "
          :title="artisanTool"
          :proficient="bonuses?.artisanTools?.selected.includes(artisanTool)"
          isButton
          @click="updateArtisanToolsSelections(artisanTool)"
        />
      </div>
    </div>

    <div v-if="bonuses.gamingSets && bonuses.gamingSets.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.gamingSets.amount }}
        {{ $t('general_labels.gaming_set_proficiency', bonuses.gamingSets.amount) }}
      </h2>
      <div class="bonus-item-area">
        <GeneralTitleDisplay
          v-for="(gamingSet, index) in bonuses.gamingSets.choices"
          :id="`gaming-set-bonus-${index}`"
          :key="`artisan-tools-bonus-${index}`"
          class="bonus-item"
          :class="{
            selected: bonuses.gamingSets.selected.includes(gamingSet),
          }"
          :disabled="
            !bonuses.gamingSets.selected.includes(gamingSet) && bonuses.gamingSets.amount === 0
          "
          :title="gamingSet"
          :proficient="bonuses?.artisanTools?.selected.includes(gamingSet)"
          isButton
          @click="updateGamingSetsSelections(gamingSet)"
        />
      </div>
    </div>

    <div v-if="bonuses.languages && bonuses.languages.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.languages.amount }}
        {{ $t('general_labels.language', bonuses.languages.amount) }}
      </h2>
      <div class="bonus-item-area">
        <!-- <button
          v-for="(language, index) in languages.choices"
          :id="`language-bonus-${index}`"
          :key="`language-bonus-${index}`"
          class="bonus-item bonus-item-large card"
          :class="{ selected: bonuses.languages.selected.includes(language) }"
          :title="`${language} ${$t(
            'character_creation.races.modal.buttons.titles.languages_bonus',
          )}`"
          :disabled="
            racialData.id !== 'custom' &&
            !bonuses.languages.selected.includes(language) &&
            bonuses.languages.amount === 0
          "
          @click="updateLanguageSelections(language)"
        >
          <LanguageDisplay
            :language="language"
            :disabled="
              racialData.id !== 'custom' &&
              !bonuses.languages.selected.includes(language) &&
              bonuses.languages.amount === 0
            "
            hasWrapper
          />
        </button> -->
        <LanguageDisplay
          v-for="(language, index) in bonuses.languages.choices"
          :id="`language-bonus-${index}`"
          :key="`language-bonus-${index}`"
          class="bonus-item"
          :class="{ selected: bonuses.languages.selected.includes(language) }"
          :languageID="language"
          :disabled="
            !bonuses.languages.selected.includes(language) && bonuses.languages.amount === 0
          "
          isButton
          @click="updateLanguageSelections(language)"
        />
      </div>
    </div>

    <div v-if="bonuses.general && bonuses.general.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.general.amount }}
        {{ bonuses.general.label }}
      </h2>
      <div class="bonus-item-area">
        <GeneralTitleListbodyDisplay
          v-for="(choice, index) in bonuses.general.choices"
          :id="`general-bonus-${index}`"
          :key="`general-bonus-${index}`"
          class="bonus-item"
          :class="{ selected: bonuses.general.selected.includes(choice) }"
          :disabled="!bonuses.general.selected.includes(choice) && bonuses.general.amount === 0"
          :title="choice.title"
          :list="choice.values"
          isButton
          @click="updateGeneralSelections(choice)"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bonus-section {
  text-align: center;

  .subheader {
    margin-top: 16px;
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
}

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
//     margin: 8px;
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     background: var(--primary-color);
//     border: solid 4px transparent;
//     transition-duration: 0.3s;
//     cursor: pointer;

//     &:disabled {
//       background: $disabled;
//       color: var(--secondary-text-color);
//       cursor: default !important;
//       border: solid 4px transparent !important;
//       box-shadow: none !important;
//     }

//     &:hover:not(:disabled) {
//       background: var(--primary-color-lighter);
//       border: solid 4px var(--secondary-text-color);
//     }
//   }

.selected {
  border: solid 4px var(--secondary-text-color) !important;
}

//   .bonus-item-large {
//     height: 207px !important;
//     width: 207px !important;
//     margin: 12px;
//   }

//   .bonus-item-counter {
//     margin: 12px;
//     border: solid 4px transparent;
//     background: var(--primary-color);
//   }
//   .bonus-item-counter.selected {
//     border: solid 4px var(--secondary-text-color);
//   }
//   .bonus-item-counter.disabled {
//     background: $disabled;
//     color: var(--secondary-text-color);
//     box-shadow: none !important;
//   }
// }
// .weapon-bonus-item-area {
//   order: 1;
//   margin-top: -24px;

//   .weapon-proficiency {
//     padding-top: 0;
//   }
// }

.race-selected {
  .bonus-item {
    pointer-events: none;
  }
}

// @media (max-width: $phone) {
//   .input-area {
//     width: 70%;
//     padding: 0 16px;
//   }
// }
</style>
