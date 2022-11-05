<script lang="ts" setup>
import { computed, onBeforeMount } from 'vue';
import { find } from 'lodash';
import { useCharacterCreationStore } from '@/stores/characterCreation';

import armorTypesJSON from '@/dataJSON/armorTypesJSON';
import artisanToolsJSON from '@/dataJSON/artisanToolsJSON';
import gamingSetsJSON from '@/dataJSON/gamingSetsJSON';
import languagesJSON from '@/dataJSON/languagesJSON';
import skillsJSON from '@/dataJSON/skillsJSON';
import statsJSON from '@/dataJSON/statsJSON';
import weaponsJSON from '@/dataJSON/weaponsJSON';

import GeneralTitleDisplay from '@/components/general/generalDisplays/GeneralTitleDisplay.vue';
import GeneralTitleListbodyDisplay from '@/components/general/generalDisplays/GeneralTitleListbodyDisplay.vue';
import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
import SkillUpdater from '@/components/general/SkillUpdater.vue';
import WeaponDisplay from '@/components/general/WeaponDisplay.vue';

import type { Race, Weapon } from '@/global-types';

export interface Props {
  racialData: Race;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const characterCreationStore = useCharacterCreationStore();

const emit = defineEmits(['all-bonuses-selected']);

const CONSTS = {
  WEAPON: 'weapon',
};
const weaponsJSONAdditionalData = weaponsJSON.map((weap) => {
  return { ...weap, bonusType: 'weapon' };
});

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

  if (bonuses.value?.proficiencies) {
    if (bonuses.value.proficiencies?.choices?.[0] === 'all') {
      bonuses.value.proficiencies.choices = componentProps.racialData?.racialTraits?.proficiencies
        ? skillsJSON
            .map((skill) => skill.name)
            .concat(
              weaponsJSONAdditionalData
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
                  weapon.bonusType = CONSTS.WEAPON;
                  return weapon;
                }) as unknown as string[],
              armorTypesJSON.map((armor) => armor.name),
              artisanToolsJSON.map((tool) => tool.name),
              gamingSetsJSON.map((set) => set.name),
            )
            .filter(
              (proficiency) =>
                !componentProps.racialData?.racialTraits?.proficiencies?.includes(proficiency),
            )
        : skillsJSON
            .map((skill) => skill.name)
            .concat(
              weaponsJSONAdditionalData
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
                  weapon.bonusType = CONSTS.WEAPON;
                  return weapon;
                }) as unknown as string[],
              armorTypesJSON.map((armor) => armor.name),
              artisanToolsJSON.map((tool) => tool.name),
              gamingSetsJSON.map((set) => set.name),
            );
    } else if (
      bonuses.value.proficiencies?.choices?.[0] === 'all weapons, skills, and artisan tools'
    ) {
      bonuses.value.proficiencies.choices = componentProps.racialData?.racialTraits?.proficiencies
        ? (skillsJSON
            .map((skill) => skill.name)
            .concat(
              weaponsJSONAdditionalData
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
                  weapon.bonusType = CONSTS.WEAPON;
                  return weapon;
                }) as unknown as string[],
              artisanToolsJSON.map((tool) => tool.name),
            )
            .filter(
              (proficiency) =>
                !componentProps.racialData?.racialTraits?.proficiencies?.includes(proficiency),
            ) as string[])
        : (armorTypesJSON.concat(
            weaponsJSONAdditionalData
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
                weapon.bonusType = CONSTS.WEAPON;
                return weapon;
              }),
          ) as unknown as string[]);
    }
  }

  if (bonuses.value?.skills?.choices[0] === 'all')
    bonuses.value.skills.choices = skillsJSON.map((skill) => skill.name);

  if (bonuses.value?.stats?.choices[0] === 'all')
    bonuses.value.stats.choices = statsJSON.map((stat) => stat.name);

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
const currentSkillValue = (skill: string): number => {
  let val = 0;

  if (bonuses.value?.skills?.selected) {
    bonuses.value?.skills?.selected.forEach((currentSkill) => {
      if (currentSkill === skill.toLowerCase()) val++;
    });
  }

  return val;
};
const currentStatValue = (stat: string): number => {
  let val = 0;

  if (bonuses.value?.stats?.selected) {
    bonuses.value?.stats?.selected.forEach((currentStat) => {
      if (currentStat === stat.toLowerCase()) val++;
    });
  }

  return val;
};
const decreaseSkillValue = (skill: string) => {
  if (
    bonuses.value?.skills?.selected &&
    bonuses.value.skills.selected.indexOf(skill.toLowerCase()) >= 0
  ) {
    bonuses.value.skills.selected.splice(
      bonuses.value.skills.selected.indexOf(skill.toLowerCase()),
      1,
    );
    // Increasing because a skill was deselected
    bonuses.value.skills.amount++;
  }
  checkIsValid();
};
const decreaseStatValue = (stat: string) => {
  if (
    bonuses.value?.stats?.selected &&
    bonuses.value.stats.selected.indexOf(stat.toLowerCase()) >= 0
  ) {
    bonuses.value.stats.selected.splice(
      bonuses.value.stats.selected.indexOf(stat.toLowerCase()),
      1,
    );
    // Increasing because a stat was deselected
    bonuses.value.stats.amount++;
  }
  checkIsValid();
};
const increaseSkillValue = (skill: string) => {
  if (bonuses.value?.skills?.amount && bonuses.value?.skills?.selected) {
    bonuses.value.skills.selected.push(skill.toLowerCase());
    // Decreasing because a skill was selected
    bonuses.value.skills.amount--;
  }
  checkIsValid();
};
const increaseStatValue = (stat: string) => {
  if (bonuses.value?.stats?.amount && bonuses.value?.stats?.selected) {
    bonuses.value.stats.selected.push(stat.toLowerCase());
    // Decreasing because a stat was selected
    bonuses.value.stats.amount--;
  }
  checkIsValid();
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
const updateProficiencySelections = (proficiency: string) => {
  if (bonuses.value?.proficiencies?.selected && bonuses.value?.proficiencies?.amount >= 0) {
    if (bonuses.value.proficiencies.selected.includes(proficiency)) {
      bonuses.value.proficiencies.selected.splice(
        bonuses.value.proficiencies.selected.indexOf(proficiency),
        1,
      );
      bonuses.value.proficiencies.amount++;
    } else {
      bonuses.value.proficiencies.selected.push(proficiency);
      bonuses.value.proficiencies.amount--;
    }
  }
  checkIsValid();
};
</script>

<template>
  <div
    class="bonus-selections"
    :class="{ 'race-selected': characterCreationStore.selectedRaceGetter?.id }"
  >
    <h1 class="bonus-header text-center">
      {{ $t('general_labels.select_bonus') }}
    </h1>
    <h2
      v-if="characterCreationStore.selectedRaceGetter?.id"
      class="bonus-deselect-subheader text-center"
    >
      {{ $t('character_creation.races.selected_race_subtitle') }}
    </h2>

    <div v-if="bonuses.stats && bonuses.stats.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.stats.amount }}
        {{ $t('general_labels.stat_bonus', bonuses.stats.amount) }}
      </h2>
      <div class="bonus-item-area">
        <SkillUpdater
          v-for="(stat, index) in bonuses.stats.choices"
          :id="`stat-bonus-${index}`"
          :key="`stat-bonus-${index}`"
          class="bonus-item"
          :skill="stat"
          :value="currentStatValue(stat)"
          :disabled="
            bonuses.stats.amount === 0 && !bonuses.stats.selected.includes(stat.toLowerCase())
          "
          :disabledMinus="currentStatValue(stat) === 0"
          :disabledPlus="bonuses.stats.amount === 0"
          @decremented="decreaseStatValue(stat)"
          @incremented="increaseStatValue(stat)"
        />
      </div>
    </div>

    <div v-if="bonuses.skills && bonuses.skills.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.skills.amount }}
        {{ $t('general_labels.skill_bonus', bonuses.skills.amount) }}
      </h2>
      <div class="bonus-item-area">
        <SkillUpdater
          v-for="(skill, index) in bonuses.skills.choices"
          :id="`skill-bonus-${index}`"
          :key="`skill-bonus-${index}`"
          class="bonus-item"
          :skill="skill"
          :value="currentSkillValue(skill)"
          :disabled="
            bonuses.skills.amount === 0 && !bonuses.skills.selected.includes(skill.toLowerCase())
          "
          :disabledMinus="currentSkillValue(skill) === 0"
          :disabledPlus="bonuses.skills.amount === 0"
          @decremented="decreaseSkillValue(skill)"
          @incremented="increaseSkillValue(skill)"
        />
      </div>
    </div>

    <div v-if="bonuses.proficiencies && bonuses.proficiencies.choices" class="bonus-section">
      <h2 class="subheader">
        {{ $t('general_labels.choose') }}
        {{ bonuses.proficiencies.amount }}
        {{ $t('general_labels.proficiency', bonuses.proficiencies.amount) }}
      </h2>
      <div class="bonus-item-area">
        <div
          v-for="(proficiency, index) in bonuses.proficiencies.choices"
          :id="`proficiency-bonus-${index}`"
          :key="`proficiency-bonus-${index}`"
        >
          <GeneralTitleDisplay
            v-if="typeof proficiency === 'string'"
            class="bonus-item"
            :class="{
              selected: bonuses.proficiencies.selected.includes(proficiency),
            }"
            :disabled="
              !bonuses.proficiencies.selected.includes(proficiency) &&
              bonuses.proficiencies.amount === 0
            "
            :title="proficiency"
            :proficient="bonuses?.proficiencies?.selected.includes(proficiency)"
            isButton
            @click="updateProficiencySelections(proficiency)"
          />
        </div>
      </div>
      <div class="bonus-item-area weapon-bonus-item-area order-1">
        <div
          v-for="(proficiency, index) in bonuses.proficiencies.choices"
          :id="`proficiency-bonus-${index}`"
          :key="`proficiency-bonus-${index}`"
        >
          <WeaponDisplay
            v-if="typeof proficiency === 'object'"
            class="bonus-item"
            :class="{
              selected: find(bonuses.proficiencies.selected, proficiency),
            }"
            :disabled="
              !bonuses.proficiencies.selected.includes(proficiency) &&
              bonuses.proficiencies.amount === 0
            "
            :proficient="bonuses?.proficiencies?.selected.includes(proficiency)"
            :weapon="(proficiency as unknown as Weapon)"
            @click="updateProficiencySelections(proficiency)"
          />
        </div>
      </div>
    </div>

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
          :key="`gaming-set-bonus-${index}`"
          class="bonus-item"
          :class="{
            selected: bonuses.gamingSets.selected.includes(gamingSet),
          }"
          :disabled="
            !bonuses.gamingSets.selected.includes(gamingSet) && bonuses.gamingSets.amount === 0
          "
          :title="gamingSet"
          :proficient="bonuses?.gamingSets?.selected.includes(gamingSet)"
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

.selected {
  border: solid 4px var(--secondary-text-color) !important;
}

.race-selected {
  .bonus-item {
    pointer-events: none;
  }
}

.bonus-deselect-subheader {
  color: $error;
}
</style>
