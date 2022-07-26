<template>
  <div class="bonus-selections">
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
          <p class="bonus-item-label">
            {{ size }}
          </p>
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
          <p class="bonus-item-label">
            {{ speed }}
          </p>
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
          <p class="bonus-item-label">
            {{ stat }}
          </p>
          <p :key="stats.selected[stat.toLowerCase()]" class="bonus-item-value">
            {{ stats.selected[stat.toLowerCase()] || 0 }}
          </p>
          <div class="counter-area">
            <button
              class="icon-button minus-button"
              :title="`${stat} ${$t('character_creation.races.modal.buttons.titles.stat_minus')}`"
              :disabled="
                (racialData.id === 'custom' && stats.selected[stat.toLowerCase()] === -10) ||
                (racialData.id !== 'custom' && !stats.selected[stat.toLowerCase()])
              "
              @click="decreaseStatValue(stat.toLowerCase())"
            >
              <mdicon name="minus" />
            </button>
            <button
              class="icon-button plus-button"
              :title="`${stat} ${$t('character_creation.races.modal.buttons.titles.stat_plus')}`"
              :disabled="
                (racialData.id === 'custom' && stats.selected[stat.toLowerCase()] === 10) ||
                (racialData.id !== 'custom' && statUpdateCount === stats.amount)
              "
              @click="increaseStatValue(stat.toLowerCase())"
            >
              <mdicon name="plus" />
            </button>
          </div>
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
          <p class="bonus-item-label">
            {{ skill }}
          </p>
          <p :key="skills.selected[skill.toLowerCase()]" class="bonus-item-value">
            {{ skills.selected[skill.toLowerCase()] || 0 }}
          </p>
          <div class="counter-area">
            <button
              class="icon-button minus-button"
              :title="`${skill} ${$t('character_creation.races.modal.buttons.titles.skill_minus')}`"
              :disabled="
                (racialData.id === 'custom' && skills.selected[skill.toLowerCase()] === -10) ||
                (racialData.id !== 'custom' && !skills.selected[skill.toLowerCase()])
              "
              @click="decreaseSkillValue(skill.toLowerCase())"
            >
              <mdicon name="minus" />
            </button>
            <button
              class="icon-button plus-button"
              :title="`${skills} ${$t('character_creation.races.modal.buttons.titles.skill_plus')}`"
              :disabled="
                (racialData.id === 'custom' && skills.selected[skill.toLowerCase()] === 10) ||
                (racialData.id !== 'custom' && skillUpdateCount === skills.amount)
              "
              @click="increaseSkillValue(skill.toLowerCase())"
            >
              <mdicon name="plus" />
            </button>
          </div>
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
          :id="`proficiency-bonus-${index}`"
          :key="`proficiency-bonus-${index}`"
          class="bonus-item card"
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
          <p class="bonus-item-label">
            {{ proficiency }}
          </p>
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
          class="bonus-item card"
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
          <p class="bonus-item-label">
            {{ artisanTool }}
          </p>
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
          <p class="bonus-item-label">
            {{ gamingSet }}
          </p>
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
          <p class="bonus-item-label">
            {{ resistance }}
          </p>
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
          <p class="bonus-item-label-large">
            {{ language }}
          </p>
          <p class="sub-label">
            ({{ getLanguageData(language).script }} {{ $t('languages.script') }} |
            {{ getLanguageData(language).type }})
          </p>
          <div class="speakers-area">
            <ul class="bonus-list">
              <li
                v-for="(value, valueIndex) in getLanguageData(language).speakers"
                :key="valueIndex"
                class="bonus-item-list"
              >
                {{ value }}
              </li>
            </ul>
          </div>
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
          <p class="bonus-item-label-large">
            {{ choice.title }}
          </p>
          <ul class="bonus-list">
            <li
              v-for="(value, valueIndex) in choice.values"
              :key="valueIndex"
              class="bonus-item-list"
            >
              {{ value }}
            </li>
          </ul>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RaceBonusSelections',
  props: {
    racialData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      availableArmorProficiencies: [
        this.$t('proficiencies.light_armor'),
        this.$t('proficiencies.medium_armor'),
        this.$t('proficiencies.heavy_armor'),
        this.$t('proficiencies.shields'),
      ],
      availableArtisanTools: [
        this.$t('artisan_tools.alchemists_supplies'),
        this.$t('artisan_tools.brewers_supplies'),
        this.$t('artisan_tools.calligraphers_supplies'),
        this.$t('artisan_tools.carpenters_tools'),
        this.$t('artisan_tools.cartographers_tools'),
        this.$t('artisan_tools.cobblers_tools'),
        this.$t('artisan_tools.cooks_utensils'),
        this.$t('artisan_tools.glassblowers_tools'),
        this.$t('artisan_tools.jewelers_tools'),
        this.$t('artisan_tools.leatherworkers_tools'),
        this.$t('artisan_tools.masons_tools'),
        this.$t('artisan_tools.painters_supplies'),
        this.$t('artisan_tools.potters_tools'),
        this.$t('artisan_tools.smiths_tools'),
        this.$t('artisan_tools.tinkers_tools'),
        this.$t('artisan_tools.weavers_tools'),
        this.$t('artisan_tools.woodcarvers_tools'),
      ],
      availableGamingSets: [
        this.$t('gaming_sets.dice_set'),
        this.$t('gaming_sets.playing_card_set'),
      ],
      availableGeneralTraits: [
        { trait: 'amphibious' },
        {
          trait: 'bite',
          value: `1d6 + ${this.$t('stats.abbreviated.strength')}`,
        },
        { trait: 'blindsider' },
        { trait: 'charge' },
        {
          trait: 'claws',
          value: `1d4 + ${this.$t('stats.abbreviated.strength')}`,
        },
        {
          trait: 'dark_vision',
          value: `12 ${this.$t('general_labels.squares')}`,
        },
        { trait: 'earth_walk' },
        { trait: 'emissary_of_the_sea' },
        { trait: 'enchantment_resistant' },
        { trait: 'equine_build' },
        { trait: 'fey_ancestry' },
        { trait: 'fey' },
        { trait: 'flight', value: `6 ${this.$t('general_labels.squares')}` },
        { trait: 'foresight' },
        { trait: 'fragile' },
        {
          trait: 'hooves',
          value: `1d4 + ${this.$t('stats.abbreviated.strength')}`,
        },
        {
          trait: 'horns',
          value: `1d6 + ${this.$t('stats.abbreviated.strength')}`,
        },
        { trait: 'jumper' },
        { trait: 'labyrinth_sense' },
        { trait: 'long_limbed' },
        { trait: 'lucky' },
        { trait: 'lucky_footwork' },
        { trait: 'magic_sight' },
        { trait: 'martial_cooperation' },
        { trait: 'mighty_roar' },
        { trait: 'nimble_escape' },
        { trait: 'powerful_attacks' },
        { trait: 'powerful_build' },
        { trait: 'radiant_flux' },
        { trait: 'relentless_endurance' },
        { trait: 'savage_attacks' },
        { trait: 'shape_changer' },
        { trait: 'sunlight_sensitivity' },
        { trait: 'surprise_attack', value: '+2d6' },
        { trait: 'swim', value: `6 ${this.$t('general_labels.squares')}` },
        {
          trait: 'tail_whip',
          value: `1d4 + ${this.$t('stats.abbreviated.strength')}`,
        },
        {
          trait: 'talons',
          value: `1d4 + ${this.$t('stats.abbreviated.strength')}`,
        },
        { trait: 'trance' },
        { trait: 'unending_breath' },
      ],
      availableLanguages: [
        this.$t('languages.abyssal'),
        this.$t('languages.celestial'),
        this.$t('languages.common'),
        this.$t('languages.deep_speech'),
        this.$t('languages.draconic'),
        this.$t('languages.dwarvish'),
        this.$t('languages.elvish'),
        this.$t('languages.giant'),
        this.$t('languages.gnomish'),
        this.$t('languages.goblin'),
        this.$t('languages.halfling'),
        this.$t('languages.infernal'),
        this.$t('languages.orc'),
        this.$t('languages.primordial'),
        this.$t('languages.sylvan'),
        this.$t('languages.undercommon'),
      ],
      availableResistances: [
        this.$t('damage_types.bludgeoning'),
        this.$t('damage_types.piercing'),
        this.$t('damage_types.slashing'),
        this.$t('damage_types.acid'),
        this.$t('damage_types.cold'),
        this.$t('damage_types.fire'),
        this.$t('damage_types.force'),
        this.$t('damage_types.lightning'),
        this.$t('damage_types.magic'),
        this.$t('damage_types.necrotic'),
        this.$t('damage_types.poison'),
        this.$t('damage_types.psychic'),
        this.$t('damage_types.radiant'),
        this.$t('damage_types.thunder'),
      ],
      availableSizes: [
        this.$t('sizes.tiny'),
        this.$t('sizes.small'),
        this.$t('sizes.medium'),
        this.$t('sizes.large'),
        this.$t('sizes.huge'),
        this.$t('sizes.gargantuan'),
      ],
      availableSkills: [
        this.$t('skills.acrobatics'),
        this.$t('skills.animal_handling'),
        this.$t('skills.arcana'),
        this.$t('skills.athletics'),
        this.$t('skills.deception'),
        this.$t('skills.history'),
        this.$t('skills.insight'),
        this.$t('skills.intimidation'),
        this.$t('skills.investigation'),
        this.$t('skills.medicine'),
        this.$t('skills.nature'),
        this.$t('skills.perception'),
        this.$t('skills.performance'),
        this.$t('skills.persuasion'),
        this.$t('skills.religion'),
        this.$t('skills.sleight_of_hand'),
        this.$t('skills.stealth'),
        this.$t('skills.survival'),
      ],
      availableSpeeds: [
        `1 ${this.$t('general_labels.square')}`,
        `2 ${this.$t('general_labels.squares')}`,
        `3 ${this.$t('general_labels.squares')}`,
        `4 ${this.$t('general_labels.squares')}`,
        `5 ${this.$t('general_labels.squares')}`,
        `6 ${this.$t('general_labels.squares')}`,
        `7 ${this.$t('general_labels.squares')}`,
        `8 ${this.$t('general_labels.squares')}`,
        `9 ${this.$t('general_labels.squares')}`,
        `10 ${this.$t('general_labels.squares')}`,
        `11 ${this.$t('general_labels.squares')}`,
        `12 ${this.$t('general_labels.squares')}`,
      ],
      availableStats: [
        this.$t('stats.charisma'),
        this.$t('stats.constitution'),
        this.$t('stats.dexterity'),
        this.$t('stats.intelligence'),
        this.$t('stats.strength'),
        this.$t('stats.wisdom'),
      ],
      availableWeaponProficiencies: [
        this.$t('proficiencies.battleaxe'),
        this.$t('proficiencies.blowgun'),
        this.$t('proficiencies.club'),
        this.$t('proficiencies.dagger'),
        this.$t('proficiencies.dart'),
        this.$t('proficiencies.flail'),
        this.$t('proficiencies.glaive'),
        this.$t('proficiencies.greataxe'),
        this.$t('proficiencies.greatclub'),
        this.$t('proficiencies.greatsword'),
        this.$t('proficiencies.halberd'),
        this.$t('proficiencies.handaxe'),
        this.$t('proficiencies.hand_crossbow'),
        this.$t('proficiencies.heavy_crossbow'),
        this.$t('proficiencies.javelin'),
        this.$t('proficiencies.lance'),
        this.$t('proficiencies.light_crossbow'),
        this.$t('proficiencies.light_hammer'),
        this.$t('proficiencies.longbow'),
        this.$t('proficiencies.longsword'),
        this.$t('proficiencies.mace'),
        this.$t('proficiencies.maul'),
        this.$t('proficiencies.morningstar'),
        this.$t('proficiencies.net'),
        this.$t('proficiencies.pike'),
        this.$t('proficiencies.quarterstaff'),
        this.$t('proficiencies.rapier'),
        this.$t('proficiencies.scimitar'),
        this.$t('proficiencies.shortbow'),
        this.$t('proficiencies.shortsword'),
        this.$t('proficiencies.sickle'),
        this.$t('proficiencies.sling'),
        this.$t('proficiencies.spear'),
        this.$t('proficiencies.trident'),
        this.$t('proficiencies.warhammer'),
        this.$t('proficiencies.war_pick'),
        this.$t('proficiencies.whip'),
      ],
      skillUpdateCount: 0,
      statUpdateCount: 0,
      updateSkills: false,
      updateStats: false,
    };
  },
  computed: {
    artisanTools() {
      let choices = [];
      if (this.bonuses?.artisanTools) {
        if (this.bonuses.artisanTools?.choices?.[0] === 'all') {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.artisanTools.choices = this.availableArtisanTools;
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
          this.bonuses.gamingSets.choices = this.availableGamingSets;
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
          this.bonuses.generalTraits.choices = this.availableGeneralTraits;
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
            ? this.availableLanguages.filter(
                (language) => !this.racialData.racialTraits.languages.includes(language),
              )
            : this.availableLanguages;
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
            ? this.availableSkills
                .concat(
                  this.availableWeaponProficiencies,
                  this.availableArmorProficiencies,
                  this.availableArtisanTools,
                  this.availableGamingSets,
                )
                .filter(
                  (proficiency) =>
                    !this.racialData.racialTraits.proficiencies.includes(proficiency),
                )
            : this.availableSkills.concat(
                this.availableWeaponProficiencies,
                this.availableArmorProficiencies,
                this.availableArtisanTools,
                this.availableGamingSets,
              );
        } else if (
          this.bonuses.proficiencies?.choices?.[0] === 'all weapons, skills, and artisan tools'
        ) {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.proficiencies.choices = this.racialData.racialTraits?.proficiencies
            ? this.availableSkills
                .concat(this.availableWeaponProficiencies, this.availableArtisanTools)
                .filter(
                  (proficiency) =>
                    !this.racialData.racialTraits.proficiencies.includes(proficiency),
                )
            : this.availableArmorProficiencies.concat(this.availableWeaponProficiencies);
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
            ? this.availableResistances.filter(
                (resistance) => !this.racialData.racialTraits.resistances.includes(resistance),
              )
            : this.availableResistances;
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
          this.bonuses.sizes.choices = this.availableSizes;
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
          this.bonuses.skills.choices = this.availableSkills;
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
          this.bonuses.speeds.choices = this.availableSpeeds;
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
          this.bonuses.stats.choices = this.availableStats;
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
    getLanguageData(language) {
      const langData = {
        [this.$t('languages.abyssal')]: {
          script: this.$t('languages.infernal'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.abyssal')],
        },
        [this.$t('languages.celestial')]: {
          script: this.$t('languages.celestial'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.celestial')],
        },
        [this.$t('languages.common')]: {
          script: this.$t('languages.common'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.common')],
        },
        [this.$t('languages.deep_speech')]: {
          script: this.$t('general_labels.no'),
          type: this.$t('languages.exotic'),
          speakers: [
            this.$t('languages.speakers.deep_speech_1'),
            this.$t('languages.speakers.deep_speech_2'),
          ],
        },
        [this.$t('languages.draconic')]: {
          script: this.$t('languages.draconic'),
          type: this.$t('languages.exotic'),
          speakers: [
            this.$t('languages.speakers.draconic_1'),
            this.$t('languages.speakers.draconic_2'),
          ],
        },
        [this.$t('languages.dwarvish')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.dwarvish')],
        },
        [this.$t('languages.elvish')]: {
          script: this.$t('languages.elvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.elvish')],
        },
        [this.$t('languages.giant')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.giant_1'), this.$t('languages.speakers.giant_2')],
        },
        [this.$t('languages.gnomish')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.gnomish')],
        },
        [this.$t('languages.goblin')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.goblin')],
        },
        [this.$t('languages.halfling')]: {
          script: this.$t('languages.common'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.halfling')],
        },
        [this.$t('languages.infernal')]: {
          script: this.$t('languages.infernal'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.infernal')],
        },
        [this.$t('languages.orc')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.standard'),
          speakers: [this.$t('languages.speakers.orc')],
        },
        [this.$t('languages.primordial')]: {
          script: this.$t('languages.dwarvish'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.primordial')],
        },
        [this.$t('languages.sylvan')]: {
          script: this.$t('languages.elvish'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.sylvan')],
        },
        [this.$t('languages.undercommon')]: {
          script: this.$t('languages.elvish'),
          type: this.$t('languages.exotic'),
          speakers: [this.$t('languages.speakers.undercommon')],
        },
      };
      return langData[language] || { script: '', type: '', speakers: '' };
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
    height: 150px;
    width: 150px;
    margin: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: var(--primary-color-transparent);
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

    &:hover {
      border: solid 4px var(--secondary-color);
    }

    .bonus-item-label {
      text-align: center;
      font-size: 18px;
    }

    .bonus-item-label-large {
      text-align: center;
      font-size: 24px;
      margin: 0;
    }

    .sub-label {
      text-align: center;
      font-size: 14px;
      margin: 0;
    }
  }
  .selected {
    border: solid 4px var(--secondary-color);
  }

  .speakers-area {
    flex-grow: 1;
    width: 100%;
  }

  .bonus-item-large {
    height: 207px !important;
    width: 207px !important;
    margin: 12px;
  }

  .bonus-item-counter {
    height: 150px;
    width: 150px;
    margin: 12px;
    border: solid 4px transparent;
    background: var(--primary-color-transparent);

    .bonus-item-label {
      text-align: center;
      font-size: 18px;
      margin: 0;
      font-weight: bold;
    }

    .bonus-item-value {
      text-align: center;
      font-size: 48px;
      margin: 24px 0 8px 0;
    }

    .counter-area {
      display: flex;
      justify-content: space-between;

      .minus-button,
      .plus-button {
        background-color: rgba(255, 255, 255, 0.3) !important;

        &:disabled {
          background: transparent !important;
          cursor: default;

          &:hover {
            background: transparent !important;
          }
        }

        &:hover {
          background-color: rgba(255, 255, 255, 0.5) !important;
        }
      }
    }
  }
  .bonus-item-counter.selected {
    border: solid 4px var(--secondary-color);
  }
  .bonus-item-counter.disabled {
    background: $disabled;
    color: var(--secondary-text-color);
    box-shadow: none !important;

    .minus-button,
    .plus-button {
      color: black;
    }
  }

  .general-bonus-item {
    height: 200px;
    width: 200px;
    justify-content: flex-start;
  }

  .bonus-list {
    padding-left: 16px;
    text-align: left;
  }
  .bonus-item-list {
    font-size: 18px;
    font-weight: normal;
  }

  .general-trait-title {
    font-size: 28px;
    font-weight: normal;
    margin-top: 0;
    margin-bottom: 4px;
  }
  .general-trait-value {
    font-size: 36px;
    font-weight: normal;
    margin: auto;
  }
  .general-trait-description {
    font-size: 19px;
    font-weight: normal;
    margin: auto;
    padding: 8px 0;
  }
}

@media (max-width: $phone) {
  .input-area {
    width: 70%;
    padding: 0 16px;
  }
}
</style>
