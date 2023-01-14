<script lang="ts" setup>
import DescriptionDisplay from '@/components/general/DescriptionDisplay.vue';
import GeneralTitleTextbodyDisplay from '@/components/general/generalDisplays/GeneralTitleTextbodyDisplay.vue';
import GeneralTitleListbodyDisplay from '@/components/general/generalDisplays/GeneralTitleListbodyDisplay.vue';

import type { Spell } from '@/global-types';

export interface Props {
  spellData: Spell;
}
const componentProps = withDefaults(defineProps<Props>(), {});
</script>

<template>
  <section class="spell-data-area d-flex justify-center flex-wrap">
    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.magic_school')"
      :textbody="componentProps.spellData.school"
      textbodySmall
    />

    <GeneralTitleTextbodyDisplay
      v-if="componentProps.spellData.ritual"
      class="spell-data"
      :title="$t('spells.ritual_spell.name')"
      :textbody="$t('spells.ritual_spell.description')"
    />

    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.casting_time')"
      :textbody="
        typeof componentProps.spellData.castingTime === 'object'
          ? componentProps.spellData.castingTime.description
          : componentProps.spellData.castingTime
      "
      :textbodySmall="!!componentProps.spellData.castingTime?.description"
    />

    <GeneralTitleTextbodyDisplay
      v-if="componentProps.spellData.damage"
      class="spell-data"
      :title="$t('spells.damage')"
      :textbody="
        typeof componentProps.spellData.damage === 'object'
          ? componentProps.spellData.damage.description
          : componentProps.spellData.damage
      "
      :textbodySmall="!!componentProps.spellData.damage?.description"
    />

    <GeneralTitleTextbodyDisplay
      v-if="componentProps.spellData.healing"
      class="spell-data"
      :title="$t('spells.healing')"
      :textbody="
        typeof componentProps.spellData.healing === 'object'
          ? componentProps.spellData.healing.description
          : componentProps.spellData.healing
      "
      :textbodySmall="!!componentProps.spellData.healing?.description"
    />

    <GeneralTitleListbodyDisplay
      v-if="componentProps.spellData.components && componentProps.spellData.components.length > 0"
      class="spell-data"
      :title="$t('spells.components.title')"
      :list="componentProps.spellData.components"
    />

    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.range')"
      :textbody="
        typeof componentProps.spellData.range === 'object'
          ? componentProps.spellData.range.description
          : componentProps.spellData.range
      "
      :textbodySmall="!!componentProps.spellData.range?.description"
    />

    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.duration')"
      :textbody="
        typeof componentProps.spellData.duration === 'object'
          ? componentProps.spellData.duration.description
          : componentProps.spellData.duration
      "
      :textbodySmall="!!componentProps.spellData.duration?.description"
    />

    <DescriptionDisplay
      class="mt-2"
      :description="componentProps.spellData.description"
      :descriptionList="componentProps.spellData?.descriptionList || {}"
      :descriptionAfter="componentProps.spellData?.descriptionAfter || {}"
      :descriptionTableHeaders="componentProps.spellData.descriptionTableHeaders || {}"
      :descriptionTableValues="componentProps.spellData.descriptionTableValues || {}"
    />
  </section>
</template>

<style lang="scss" scoped>
.spell-data {
  margin: 12px;
}
</style>
