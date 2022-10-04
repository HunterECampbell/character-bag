<!-- eslint-disable vue/no-use-v-if-with-v-for -->
<template>
  <div class="bonus-selections" :class="{ 'race-selected': selectedRace.id }">
    <div v-if="racialData.id === 'custom'" class="input-area">
      <label for="custom-race-input">{{ $t('character_creation.races.modal.inputs.race') }}</label>
      <input id="custom-race-input" v-model="racialData.name" @input="checkIsValid" />
    </div>

    <h1 class="bonus-header card-header">
      {{ $t('general_labels.select_bonus') }}
    </h1>

    <div v-if="generalTraits && generalTraits.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ generalTraits.amount > 0 ? generalTraits.amount : $t('general_labels.your') }}
        {{
          generalTraits.amount === 1
            ? $t('general_labels.racial_trait')
            : $t('general_labels.racial_traits')
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(generalTrait, index) in generalTraits.choices"
          :id="`general-trait-bonus-${index}`"
          :key="`general-trait-bonus-${index}`"
          class="bonus-item bonus-item-large card"
          :class="{
            selected: bonuses.generalTraits.selected.includes(generalTrait),
          }"
          :title="`${
            generalTrait.value
              ? $t(`racial_traits.${generalTrait.trait}`)
              : $t(`racial_traits.${generalTrait.trait}.title`)
          } ${$t('character_creation.races.modal.buttons.titles.general_traits_bonus')}`"
          @click="updateGeneralTraitsSelections(generalTrait)"
        >
          <p class="general-trait-title">
            {{
              generalTrait.value
                ? $t(`racial_traits.${generalTrait.trait}`)
                : $t(`racial_traits.${generalTrait.trait}.title`)
            }}
          </p>
          <p v-if="generalTrait.value" class="general-trait-value">
            {{ generalTrait.value }}
          </p>
          <p v-else class="general-trait-description">
            {{ $t(`racial_traits.${generalTrait.trait}.description`) }}
          </p>
        </button>
      </div>
    </div>

    <div v-if="sizes && sizes.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ sizes.amount }}
        {{ sizes.amount === 1 ? $t('general_labels.size') : $t('general_labels.sizes') }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(size, index) in sizes.choices"
          :id="`size-bonus-${index}`"
          :key="`size-bonus-${index}`"
          class="bonus-item card"
          :class="{ selected: bonuses.sizes.selected.includes(size) }"
          :title="`${size} ${$t('character_creation.races.modal.buttons.titles.size_bonus')}`"
          :disabled="!bonuses.sizes.selected.includes(size) && bonuses.sizes.amount === 0"
          @click="updateSizeSelections(size)"
        >
          <GeneralDisplay :label="size" hasWrapper small />
        </button>
      </div>
    </div>

    <div v-if="speeds && speeds.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ speeds.amount }}
        {{ speeds.amount === 1 ? $t('general_labels.speed') : $t('general_labels.speeds') }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(speed, index) in speeds.choices"
          :id="`speed-bonus-${index}`"
          :key="`speeds-bonus-${index}`"
          class="bonus-item card"
          :class="{ selected: bonuses.speeds.selected.includes(speed) }"
          :title="`${speed} ${$t('character_creation.races.modal.buttons.titles.speed_bonus')}`"
          :disabled="!bonuses.speeds.selected.includes(speed) && bonuses.speeds.amount === 0"
          @click="updateSpeedSelections(speed)"
        >
          <GeneralDisplay :label="speed" hasWrapper small />
        </button>
      </div>
    </div>

    <div v-if="stats && stats.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{
          racialData.id !== 'custom' ? stats.amount - statUpdateCount : $t('general_labels.your')
        }}
        {{
          stats.amount === 1 ? $t('general_labels.stat_bonus') : $t('general_labels.stat_bonuses')
        }}
      </h1>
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
              statUpdateCount === stats.amount &&
              racialData.id !== 'custom',
          }"
        >
          <SkillUpdater
            :skill="stat"
            :value="stats.selected[stat.toLowerCase()] || 0"
            :disabled="!stats.selected[stat.toLowerCase()] && statUpdateCount === stats.amount"
            :disabledMinus="
              stats.selected[stat.toLowerCase()] === -10 || !stats.selected[stat.toLowerCase()]
            "
            :disabledPlus="
              stats.selected[stat.toLowerCase()] === 10 || statUpdateCount === stats.amount
            "
            hasWrapper
            @decrement="decreaseStatValue(stat.toLowerCase())"
            @increment="increaseStatValue(stat.toLowerCase())"
          />
        </div>
      </div>
    </div>

    <div v-if="skills && skills.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{
          racialData.id !== 'custom' ? skills.amount - skillUpdateCount : $t('general_labels.your')
        }}
        {{
          skills.amount === 1
            ? $t('general_labels.skill_bonus')
            : $t('general_labels.skill_bonuses')
        }}
      </h1>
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
              skillUpdateCount === skills.amount &&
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
    </div>

    <div v-if="proficiencies && proficiencies.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ racialData.id !== 'custom' ? proficiencies.amount : $t('general_labels.your') }}
        {{
          proficiencies.amount === 1
            ? $t('general_labels.proficiency')
            : $t('general_labels.proficiencies')
        }}
      </h1>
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
    </div>

    <div v-if="artisanTools && artisanTools.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ artisanTools.amount }}
        {{
          artisanTools.amount === 1
            ? $t('general_labels.artisan_tool_proficiency')
            : $t('general_labels.artisan_tool_proficiencies')
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(artisanTool, index) in artisanTools.choices"
          :id="`artisan-tool-bonus-${index}`"
          :key="`artisan-tools-bonus-${index}`"
          class="bonus-item bonus-item-large card"
          :class="{
            selected: bonuses.artisanTools.selected.includes(artisanTool),
          }"
          :title="`${artisanTool} ${$t(
            'character_creation.races.modal.buttons.titles.artisan_tools_bonus',
          )}`"
          :disabled="
            !bonuses.artisanTools.selected.includes(artisanTool) &&
            bonuses.artisanTools.amount === 0
          "
          @click="updateArtisanToolsSelections(artisanTool)"
        >
          <GeneralDisplay
            :label="artisanTool"
            :proficient="bonuses.artisanTools.selected.includes(artisanTool)"
            hasWrapper
            small
          />
        </button>
      </div>
    </div>

    <div v-if="gamingSets && gamingSets.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ gamingSets.amount }}
        {{
          gamingSets.amount === 1
            ? $t('general_labels.gaming_set_proficiency')
            : $t('general_labels.gaming_set_proficiencies')
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(gamingSet, index) in gamingSets.choices"
          :id="`gaming-set-bonus-${index}`"
          :key="`artisan-tools-bonus-${index}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.gamingSets.selected.includes(gamingSet),
          }"
          :title="`${gamingSet} ${$t(
            'character_creation.races.modal.buttons.titles.gaming_sets_bonus',
          )}`"
          :disabled="
            !bonuses.gamingSets.selected.includes(gamingSet) && bonuses.gamingSets.amount === 0
          "
          @click="updateGamingSetsSelections(gamingSet)"
        >
          <GeneralDisplay
            :label="gamingSet"
            :proficient="bonuses.gamingSets.selected.includes(gamingSet)"
            hasWrapper
            small
          />
        </button>
      </div>
    </div>

    <div v-if="resistances && resistances.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ racialData.id !== 'custom' ? resistances.amount : $t('general_labels.your') }}
        {{
          resistances.amount === 1
            ? $t('general_labels.resistance')
            : $t('general_labels.resistances')
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(resistance, index) in resistances.choices"
          :id="`resistance-bonus-${index}`"
          :key="`resistances-bonus-${index}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.resistances.selected.includes(resistance),
          }"
          :title="`${resistance} ${$t(
            'character_creation.races.modal.buttons.titles.resistance_bonus',
          )}`"
          :disabled="
            racialData.id !== 'custom' &&
            !bonuses.resistances.selected.includes(resistance) &&
            bonuses.resistances.amount === 0
          "
          @click="updateResistanceSelections(resistance)"
        >
          <GeneralDisplay :label="resistance" hasWrapper small />
        </button>
      </div>
    </div>

    <div v-if="languages && languages.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ racialData.id !== 'custom' ? languages.amount : $t('general_labels.your') }}
        {{
          languages.amount === 1 ? $t('general_labels.language') : $t('general_labels.languages')
        }}
      </h1>
      <div class="bonus-item-area">
        <button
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
        </button>
      </div>
    </div>

    <div v-if="general && general.choices" class="bonus-section">
      <h1 class="card-subheader">
        {{ $t('general_labels.choose') }}
        {{ general.amount }}
        {{ general.label }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(choice, index) in general.choices"
          :id="`general-bonus-${index}`"
          :key="`general-bonus-${index}`"
          class="general-bonus-item bonus-item card"
          :class="{ selected: bonuses.general.selected.includes(choice) }"
          :title="`${choice.title} ${$t('character_creation.races.modal.buttons.titles.general')}`"
          :disabled="!bonuses.general.selected.includes(choice) && bonuses.general.amount === 0"
          @click="updateGeneralSelections(choice)"
        >
          <GeneralDisplay :label="choice.title" :messageList="choice.values" hasWrapper />
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import GeneralDisplay from '@/components/general/GeneralDisplay.vue';
import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
import SkillUpdater from '@/components/general/SkillUpdater.vue';
import WeaponDisplay from '@/components/general/WeaponDisplay.vue';

import armorTypesJSON from '@/dataJSON/armorTypesJSON.js';
import artisanToolsJSON from '@/dataJSON/artisanToolsJSON.js';
import damageTypesJSON from '@/dataJSON/damageTypesJSON.js';
import gamingSetsJSON from '@/dataJSON/gamingSetsJSON.js';
import generalTraitsJSON from '@/dataJSON/generalTraitsJSON.js';
import languagesJSON from '@/dataJSON/languagesJSON.js';
import sizesJSON from '@/dataJSON/sizesJSON.js';
import skillsJSON from '@/dataJSON/skillsJSON.js';
import speedsJSON from '@/dataJSON/speedsJSON.js';
import statsJSON from '@/dataJSON/statsJSON.js';
import weaponsJSON from '@/dataJSON/weaponsJSON.js';

export default {
  name: 'RaceBonusSelections',
  components: {
    GeneralDisplay,
    LanguageDisplay,
    SkillUpdater,
    WeaponDisplay,
  },
  props: {
    racialData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      CONSTS: {
        WEAPON: 'weapon',
      },
      skillUpdateCount: 0,
      statUpdateCount: 0,
      updateSkills: false,
      updateStats: false,
    };
  },
  computed: {
    ...mapGetters('characterCreation', ['selectedRace']),
    artisanTools() {
      let choices = [];
      if (this.bonuses?.artisanTools) {
        if (this.bonuses.artisanTools?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.artisanTools.choices = artisanToolsJSON.map((tool) => tool.name);
        }
        choices = this.bonuses.artisanTools;
      }
      return choices;
    },
    bonuses() {
      return this.racialData.bonuses;
    },
    gamingSets() {
      let choices = [];
      if (this.bonuses?.gamingSets) {
        if (this.bonuses.gamingSets?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.gamingSets.choices = gamingSetsJSON.map((set) => set.name);
        }
        choices = this.bonuses.gamingSets;
      }
      return choices;
    },
    general() {
      return this.bonuses?.general;
    },
    generalTraits() {
      let choices = [];
      if (this.bonuses?.generalTraits) {
        if (this.bonuses.generalTraits?.choices?.[0] === 'all')
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.generalTraits.choices = generalTraitsJSON;
        choices = this.bonuses.generalTraits;
      }
      return choices;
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
    resistances() {
      let choices = [];
      if (this.bonuses?.resistances) {
        if (this.bonuses.resistances?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.resistances.choices = this.racialData.racialTraits?.resistances
            ? damageTypesJSON
                .filter((type) => !this.racialData.racialTraits.languages.includes(type.name))
                .map((lang) => lang.name)
            : damageTypesJSON.map((type) => type.name);
        }
        choices = this.bonuses.resistances;
      }
      return choices;
    },
    sizes() {
      let choices = [];
      if (this.bonuses?.sizes) {
        if (this.bonuses.sizes?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.sizes.choices = sizesJSON.map((size) => size.name);
        }
        choices = this.bonuses.sizes;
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
    speeds() {
      let choices = [];
      if (this.bonuses?.speeds) {
        if (this.bonuses.speeds?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.speeds.choices = speedsJSON.map((speed) => speed.value);
        }
        choices = this.bonuses.speeds;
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
  created() {
    if (this.skills.selected && Object.values(this.skills.selected).length > 0) {
      let count = 0;
      Object.values(this.skills.selected).forEach((skill) => {
        count += skill;
      });
      this.skillUpdateCount = count;
    }

    if (this.stats.selected && Object.values(this.stats.selected).length > 0) {
      let count = 0;
      Object.values(this.stats.selected).forEach((stat) => {
        count += stat;
      });
      this.statUpdateCount = count;
    }

    this.checkIsValid();
  },
  methods: {
    checkIsValid() {
      let sizesAreValid = false;
      let speedsAreValid = false;
      let skillsAreValid = false;
      let statsAreValid = false;
      let proficienciesAreValid = false;
      let artisanToolsAreValid = false;
      let gamingSetsAreValid = false;
      let resistancesAreValid = false;
      let languagesAreValid = false;
      let generalTraitsSelectionsAreValid = false;
      let generalSelectionsAreValid = false;
      let customRaceNameIsValid =
        this.racialData.id === 'custom' && this.racialData.name.length > 0;

      if (this.sizes && Object.entries(this.sizes).length > 0) {
        if (this.sizes.amount === 0) sizesAreValid = true;
      } else sizesAreValid = true;

      if (this.speeds && Object.entries(this.speeds).length > 0) {
        if (this.speeds.amount === 0) speedsAreValid = true;
      } else speedsAreValid = true;

      if (this.skills && Object.entries(this.skills).length > 0) {
        if (this.skills.amount === this.skillUpdateCount) skillsAreValid = true;
      } else skillsAreValid = true;

      if (this.stats && Object.entries(this.stats).length > 0) {
        if (this.stats.amount === this.statUpdateCount) statsAreValid = true;
      } else statsAreValid = true;

      if (this.proficiencies && Object.entries(this.proficiencies).length > 0) {
        if (this.proficiencies.amount === 0) proficienciesAreValid = true;
      } else proficienciesAreValid = true;

      if (this.artisanTools && Object.entries(this.artisanTools).length > 0) {
        if (this.artisanTools.amount === 0) artisanToolsAreValid = true;
      } else artisanToolsAreValid = true;

      if (this.gamingSets && Object.entries(this.gamingSets).length > 0) {
        if (this.gamingSets.amount === 0) gamingSetsAreValid = true;
      } else gamingSetsAreValid = true;

      if (this.resistances && Object.entries(this.resistances).length > 0) {
        if (this.resistances.amount === 0) resistancesAreValid = true;
      } else resistancesAreValid = true;

      if (this.languages && Object.entries(this.languages).length > 0) {
        if (this.languages.amount === 0) languagesAreValid = true;
      } else languagesAreValid = true;

      if (this.generalTraits && Object.entries(this.generalTraits).length > 0) {
        if (this.generalTraits.amount === 0) generalTraitsSelectionsAreValid = true;
      } else generalTraitsSelectionsAreValid = true;

      if (this.general && Object.entries(this.general).length > 0) {
        if (this.general.amount === 0) generalSelectionsAreValid = true;
      } else generalSelectionsAreValid = true;

      this.$emit(
        'allBonusesSelected',
        (this.racialData.id === 'custom' &&
          customRaceNameIsValid &&
          sizesAreValid &&
          speedsAreValid) ||
          (this.racialData.id !== 'custom' &&
            sizesAreValid &&
            speedsAreValid &&
            skillsAreValid &&
            statsAreValid &&
            proficienciesAreValid &&
            artisanToolsAreValid &&
            gamingSetsAreValid &&
            resistancesAreValid &&
            languagesAreValid &&
            generalTraitsSelectionsAreValid &&
            generalSelectionsAreValid),
      );
    },
    decreaseSkillValue(skill) {
      if (!this.skills.selected[skill]) this.skills.selected[skill] = 0;
      this.skills.selected[skill]--;
      this.skillUpdateCount--;
      this.updateSkills = !this.updateSkills;
      this.checkIsValid();
    },
    increaseSkillValue(skill) {
      if (!this.skills.selected[skill]) this.skills.selected[skill] = 0;
      this.skills.selected[skill]++;
      this.skillUpdateCount++;
      this.updateSkills = !this.updateSkills;
      this.checkIsValid();
    },
    decreaseStatValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]--;
      this.statUpdateCount--;
      this.updateStats = !this.updateStats;
      this.checkIsValid();
    },
    increaseStatValue(stat) {
      if (!this.stats.selected[stat]) this.stats.selected[stat] = 0;
      this.stats.selected[stat]++;
      this.statUpdateCount++;
      this.updateStats = !this.updateStats;
      this.checkIsValid();
    },
    updateArtisanToolsSelections(artisanTool) {
      if (this.bonuses.artisanTools.selected.includes(artisanTool)) {
        this.bonuses.artisanTools.selected.splice(
          this.bonuses.artisanTools.selected.indexOf(artisanTool),
          1,
        );
        this.bonuses.artisanTools.amount++;
      } else {
        this.bonuses.artisanTools.selected.push(artisanTool);
        this.bonuses.artisanTools.amount--;
      }
      this.checkIsValid();
    },
    updateGamingSetsSelections(gamingSet) {
      if (this.bonuses.gamingSets.selected.includes(gamingSet)) {
        this.bonuses.gamingSets.selected.splice(
          this.bonuses.gamingSets.selected.indexOf(gamingSet),
          1,
        );
        this.bonuses.gamingSets.amount++;
      } else {
        this.bonuses.gamingSets.selected.push(gamingSet);
        this.bonuses.gamingSets.amount--;
      }
      this.checkIsValid();
    },
    updateGeneralSelections(item) {
      if (this.bonuses.general.selected.includes(item)) {
        this.bonuses.general.selected.splice(this.bonuses.general.selected.indexOf(item), 1);
        this.bonuses.general.amount++;
      } else {
        this.bonuses.general.selected.push(item);
        this.bonuses.general.amount--;
      }
      this.checkIsValid();
    },
    updateGeneralTraitsSelections(trait) {
      if (this.bonuses.generalTraits.selected.includes(trait)) {
        this.bonuses.generalTraits.selected.splice(
          this.bonuses.generalTraits.selected.indexOf(trait),
          1,
        );
        this.bonuses.generalTraits.amount++;
      } else {
        this.bonuses.generalTraits.selected.push(trait);
        this.bonuses.generalTraits.amount--;
      }
      this.checkIsValid();
    },
    updateLanguageSelections(language) {
      if (this.bonuses.languages.selected.includes(language)) {
        this.bonuses.languages.selected.splice(
          this.bonuses.languages.selected.indexOf(language),
          1,
        );
        this.bonuses.languages.amount++;
      } else {
        this.bonuses.languages.selected.push(language);
        this.bonuses.languages.amount--;
      }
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
    updateResistanceSelections(resistance) {
      if (this.bonuses.resistances.selected.includes(resistance)) {
        this.bonuses.resistances.selected.splice(
          this.bonuses.resistances.selected.indexOf(resistance),
          1,
        );
        this.bonuses.resistances.amount++;
      } else {
        this.bonuses.resistances.selected.push(resistance);
        this.bonuses.resistances.amount--;
      }
      this.checkIsValid();
    },
    updateSizeSelections(size) {
      if (this.bonuses.sizes.selected.includes(size)) {
        this.bonuses.sizes.selected.splice(this.bonuses.sizes.selected.indexOf(size), 1);
        this.bonuses.sizes.amount++;
      } else {
        this.bonuses.sizes.selected.push(size);
        this.bonuses.sizes.amount--;
      }
      this.checkIsValid();
    },
    updateSpeedSelections(speed) {
      if (this.bonuses.speeds.selected.includes(speed)) {
        this.bonuses.speeds.selected.splice(this.bonuses.speeds.selected.indexOf(speed), 1);
        this.bonuses.speeds.amount++;
      } else {
        this.bonuses.speeds.selected.push(speed);
        this.bonuses.speeds.amount--;
      }
      this.checkIsValid();
    },
  },
};
</script>

<style lang="scss" scoped>
.input-area {
  width: 90%;
  padding: 0 32px;
}

.bonus-item-area {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding-bottom: 24px;

  .bonus-item {
    margin: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: var(--primary-color);
    border: solid 4px transparent;
    transition-duration: 0.3s;
    cursor: pointer;

    &:disabled {
      background: $disabled;
      color: var(--secondary-text-color);
      cursor: default !important;
      border: solid 4px transparent !important;
      box-shadow: none !important;
    }

    &:hover:not(:disabled) {
      background: var(--primary-color-lighter);
      border: solid 4px var(--secondary-text-color);
    }
  }

  .selected {
    border: solid 4px var(--secondary-text-color);
  }

  .bonus-item-large {
    height: 207px !important;
    width: 207px !important;
    margin: 12px;
  }

  .bonus-item-counter {
    margin: 12px;
    border: solid 4px transparent;
    background: var(--primary-color);
  }
  .bonus-item-counter.selected {
    border: solid 4px var(--secondary-text-color);
  }
  .bonus-item-counter.disabled {
    background: $disabled;
    color: var(--secondary-text-color);
    box-shadow: none !important;
  }
}
.weapon-bonus-item-area {
  order: 1;
  margin-top: -24px;

  .weapon-proficiency {
    padding-top: 0;
  }
}

.race-selected {
  .bonus-item {
    pointer-events: none;
  }
}

@media (max-width: $phone) {
  .input-area {
    width: 70%;
    padding: 0 16px;
  }
}
</style>
