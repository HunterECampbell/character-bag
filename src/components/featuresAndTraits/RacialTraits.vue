<script lang="ts" setup>
import { computed } from 'vue';

import DescriptionDisplay from '@/components/general/DescriptionDisplay.vue';
import GeneralTitleListbodyDisplay from '@/components/general/generalDisplays/GeneralTitleListbodyDisplay.vue';
import GeneralTitleTextbodyDisplay from '@/components/general/generalDisplays/GeneralTitleTextbodyDisplay.vue';

import type { Race } from '@/global-types';

export interface Props {
  racialData: Race;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const advantages = computed(() => {
  return componentProps.racialData?.racialTraits?.advantages || [];
});
const disadvantages = computed(() => {
  return componentProps.racialData?.racialTraits?.disadvantages || [];
});
const generalTraits = computed(() => {
  return componentProps.racialData?.racialTraits?.general
    ? Object.entries(componentProps.racialData.racialTraits.general)
    : [];
});
const languages = computed(() => {
  return componentProps.racialData?.racialTraits?.languages || [];
});
const proficiencies = computed(() => {
  return componentProps.racialData?.racialTraits?.proficiencies || [];
});
const resistances = computed(() => {
  return componentProps.racialData?.racialTraits?.resistances || [];
});
const spells = computed(() => {
  return componentProps.racialData?.racialTraits?.spells || [];
});
const stats = computed(() => {
  return componentProps.racialData?.racialTraits?.stats
    ? Object.entries(componentProps.racialData.racialTraits.stats)
    : [];
});
</script>

<template>
  <section v-if="componentProps.racialData?.racialTraits" class="racial-traits-area overflow-auto">
    <DescriptionDisplay :description="(componentProps.racialData?.description as string)" />

    <div id="racial-traits-display-area" class="pt-4 d-flex justify-center flex-wrap">
      <GeneralTitleTextbodyDisplay
        class="display-item"
        :title="$t('general_labels.size', 1)"
        :textbody="(componentProps.racialData.racialTraits.size as string)"
      />

      <GeneralTitleTextbodyDisplay
        v-for="(stat, index) in stats"
        :key="`stats-${index}`"
        class="display-item"
        :title="$t(`stats.${stat[0]}`)"
        :textbody="`${stat[1] > 0 ? '+' : ''}${stat[1]}`"
        textbodyLarge
      />

      <GeneralTitleTextbodyDisplay
        v-for="(item, index) in generalTraits"
        :key="`general-items-${index}`"
        class="display-item"
        :title="item[1].title"
        :textbody="item[1].value"
        :textbodyAsDescription="item[1].description"
      />

      <GeneralTitleListbodyDisplay
        class="display-item"
        :title="$t('general_labels.proficiency', 2)"
        :list="proficiencies.length ? proficiencies : [$t('general_labels.na')]"
      />

      <GeneralTitleListbodyDisplay
        class="display-item"
        :title="$t('general_labels.advantages')"
        :list="advantages.length ? advantages : [$t('general_labels.na')]"
      />

      <GeneralTitleListbodyDisplay
        class="display-item"
        :title="$t('general_labels.disadvantages')"
        :list="disadvantages.length ? disadvantages : [$t('general_labels.na')]"
      />

      <GeneralTitleListbodyDisplay
        class="display-item"
        :title="$t('general_labels.resistance', 2)"
        :list="resistances.length ? resistances : [$t('general_labels.na')]"
      />

      <GeneralTitleListbodyDisplay
        class="display-item"
        :title="$t('general_labels.language', 2)"
        :list="languages"
      />

      <GeneralTitleListbodyDisplay
        v-if="spells.length"
        class="display-item"
        :title="$t('general_labels.spells')"
        :list="spells.map((spell) => spell.name)"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.display-item {
  margin: 8px;
}
</style>
