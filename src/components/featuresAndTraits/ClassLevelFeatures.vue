<script lang="ts" setup>
import DescriptionDisplay from '@/components/general/DescriptionDisplay.vue';
import GeneralTitleTextbodyDisplay from '@/components/general/generalDisplays/GeneralTitleTextbodyDisplay.vue';
import GeneralTitleListbodyDisplay from '@/components/general/generalDisplays/GeneralTitleListbodyDisplay.vue';

import type { CharacterClass } from '@/global-types';

export interface Props {
  classData: CharacterClass;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const getLevel = (level: string): string => {
  return level.match(/\d+/g)?.[0] || '';
};
</script>

<template>
  <section class="class-features-area pb-4">
    <h1 class="class-features-level-title text-center">
      {{ $t('character_creation.classes.subtitles.class_features') }}
    </h1>

    <div class="feature-section pb-4">
      <section class="d-flex justify-center align-center flex-wrap">
        <GeneralTitleTextbodyDisplay
          v-if="componentProps.classData?.classFeatures?.spellcastingAbility"
          class="display-item"
          :title="$t('general_labels.spellcasting_ability')"
          :textbody="componentProps.classData.classFeatures.spellcastingAbility"
        />

        <!-- TODO: Get current level -->
        <GeneralTitleTextbodyDisplay
          v-if="componentProps.classData?.classFeatures?.spellSaveDC"
          class="display-item"
          :title="$t('general_labels.spell_save_dc')"
          :textbody="`${
            componentProps.classData?.classFeatures?.levels?.level1?.proficiencyBonus
              ? (
                  8 + componentProps.classData.classFeatures.levels.level1.proficiencyBonus
                ).toString()
              : '8'
          } + ${componentProps.classData.classFeatures.spellSaveDC}`"
        />

        <!-- TODO: Get current level -->
        <GeneralTitleTextbodyDisplay
          v-if="componentProps.classData?.classFeatures?.spellAttackModifier"
          class="display-item"
          :title="$t('general_labels.spell_attack_modifier')"
          :textbody="`${componentProps.classData?.classFeatures?.levels?.level1?.proficiencyBonus} + ${componentProps.classData.classFeatures.spellAttackModifier}`"
        />
      </section>
    </div>

    <div
      v-for="(level, levelIndex, index) in componentProps.classData?.classFeatures?.levels"
      :key="`class-level-${index}`"
      class="feature-section"
    >
      <div
        v-for="(feature, featureIndex) in level.features"
        :key="`class-feature-${featureIndex}`"
        class="feature-subsection py-2"
      >
        <h2 class="class-feature-title pb-2 text-center">
          {{ $t('general_labels.level') }} {{ getLevel(levelIndex.toString()) }} -
          {{ feature.name }}
        </h2>

        <section class="d-flex justify-center align-center flex-wrap">
          <GeneralTitleTextbodyDisplay
            v-if="feature.abilityScore"
            class="display-item"
            :title="$t('general_labels.bonus')"
            :textbody="`+${feature.abilityScore}`"
            textbodyLarge
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.activationTime"
            class="display-item"
            :title="$t('character_creation.classes.labels.activation_time')"
            :textbody="feature.activationTime"
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.range"
            class="display-item"
            :title="$t('character_creation.classes.labels.range')"
            :textbody="
              typeof feature.range === 'object' ? feature.range.description : feature.range
            "
            :textbodySmall="typeof feature.range === 'object'"
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.duration"
            class="display-item"
            :title="$t('character_creation.classes.labels.duration')"
            :textbody="
              typeof feature.duration === 'object' ? feature.duration.description : feature.duration
            "
            :textbodySmall="typeof feature.duration === 'object'"
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.kiPointsNeeded"
            class="display-item"
            :title="$t('character_creation.classes.monk.ki_points_needed')"
            :textbody="
              typeof feature.kiPointsNeeded === 'object'
                ? feature.kiPointsNeeded.description
                : feature.kiPointsNeeded.toString()
            "
            :textbodyLarge="typeof feature.kiPointsNeeded === 'number'"
            :textbodySmall="typeof feature.kiPointsNeeded === 'object'"
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.sorceryPointsNeeded"
            class="display-item"
            :title="$t('character_creation.classes.sorcerer.sorcery_points_needed')"
            :textbody="feature.sorceryPointsNeeded.toString()"
            textbodyLarge
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.damage"
            class="display-item"
            :title="$t('spells.damage')"
            :textbody="
              typeof feature.damage === 'object' ? feature.damage.description : feature.damage
            "
            :textbodySmall="typeof feature.damage === 'object'"
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.uses"
            class="display-item"
            :title="$t('character_creation.classes.labels.uses')"
            :textbody="typeof feature.uses === 'object' ? feature.uses.description : feature.uses"
            :textbodySmall="typeof feature.uses === 'object'"
          />

          <GeneralTitleTextbodyDisplay
            v-if="feature.armorClass"
            class="display-item"
            :title="$t('character_creation.classes.labels.armor_class')"
            :textbody="
              typeof feature.armorClass === 'object'
                ? feature.armorClass.description
                : feature.armorClass
            "
            :textbodySmall="typeof feature.armorClass === 'object'"
          />

          <GeneralTitleListbodyDisplay
            v-if="feature.bonuses && feature.bonuses.length > 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.bonus', feature.bonuses.length)"
            :list="feature.bonuses"
          />
          <GeneralTitleTextbodyDisplay
            v-else-if="feature.bonuses && feature.bonuses.length === 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.bonus', feature.bonuses.length)"
            :textbody="feature.bonuses[0]"
            textbodySmall
          />

          <GeneralTitleListbodyDisplay
            v-if="feature.penalties && feature.penalties.length > 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.penalties')"
            :list="feature.penalties"
          />
          <GeneralTitleTextbodyDisplay
            v-else-if="feature.penalties && feature.penalties.length === 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.penalties')"
            :textbody="feature.penalties[0]"
            textbodySmall
          />

          <GeneralTitleListbodyDisplay
            v-if="feature.immunities && feature.immunities.length > 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.immunities')"
            :list="feature.immunities"
          />
          <GeneralTitleTextbodyDisplay
            v-else-if="feature.immunities && feature.immunities.length === 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.immunities')"
            :textbody="feature.immunities[0]"
            textbodySmall
          />

          <GeneralTitleListbodyDisplay
            v-if="feature.advantages && feature.advantages.length > 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.advantages')"
            :list="feature.advantages"
          />
          <GeneralTitleTextbodyDisplay
            v-else-if="feature.advantages && feature.advantages.length === 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.advantages')"
            :textbody="feature.advantages[0]"
            textbodySmall
          />

          <GeneralTitleListbodyDisplay
            v-if="feature.disadvantages && feature.disadvantages.length > 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.disadvantages')"
            :list="feature.disadvantages"
          />
          <GeneralTitleTextbodyDisplay
            v-else-if="feature.disadvantages && feature.disadvantages.length === 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.disadvantages')"
            :textbody="feature.disadvantages[0]"
            textbodySmall
          />

          <GeneralTitleListbodyDisplay
            v-if="feature.resistances && feature.resistances.length > 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.resistances')"
            :list="feature.resistances"
          />
          <GeneralTitleTextbodyDisplay
            v-else-if="feature.resistances && feature.resistances.length === 1"
            class="display-item"
            :title="$t('character_creation.classes.labels.resistances')"
            :textbody="feature.resistances[0]"
            textbodySmall
          />
        </section>

        <DescriptionDisplay
          v-if="feature.description"
          :description="feature.description || {}"
          :descriptionList="feature.descriptionList || {}"
          :descriptionAfter="feature.descriptionAfter || {}"
        />
      </div>

      <div v-if="!level.features" class="empty-feature-area py-8">
        <h2 class="class-feature-title text-center">
          {{ $t('general_labels.level') }}
          {{ getLevel(levelIndex.toString()) }}
        </h2>
        <h2 class="class-feature-subtitle">
          {{ $t('character_creation.classes.labels.no_new_features') }}
        </h2>
      </div>

      <v-divider
        v-if="
          componentProps.classData?.classFeatures?.levels &&
          index !== Object.entries(componentProps.classData?.classFeatures?.levels).length - 1
        "
        class="class-feature-divider ma-4 rounded-lg"
        thickness="4px"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.class-features-level-title {
  font-size: 2em;
}

.feature-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  .feature-subsection {
    width: calc(100% - 32px);
  }

  .display-item {
    margin: 8px;
  }
}

.class-feature-divider {
  width: calc(100% - 32px);
}
</style>
