<!-- <script>
export default {
  props: {
    racialData: {
      type: Object,
      required: true,
    },
  },
  computed: {
    advantages() {
      return this.racialData.racialTraits.advantages ?? [];
    },
    disadvantages() {
      return this.racialData.racialTraits.disadvantages ?? [];
    },
    generalTraits() {
      return this.racialData.racialTraits.general
        ? Object.entries(this.racialData.racialTraits.general)
        : [];
    },
    languages() {
      return this.racialData.racialTraits.languages ?? [];
    },
    proficiencies() {
      return this.racialData.racialTraits.proficiencies ?? [];
    },
    resistances() {
      return this.racialData.racialTraits.resistances ?? [];
    },
    skills() {
      return this.racialData.racialTraits.skills
        ? Object.entries(this.racialData.racialTraits.skills)
        : [];
    },
    spells() {
      return this.racialData.racialTraits.spells || [];
    },
    stats() {
      return this.racialData.racialTraits.stats
        ? Object.entries(this.racialData.racialTraits.stats)
        : [];
    },
  },
};
</script> -->

<script lang="ts" setup>
import DescriptionDisplay from '@/components/general/DescriptionDisplay.vue';
import GeneralTitleTextbodyDisplay from '@/components/general/generalDisplays/GeneralTitleTextbodyDisplay.vue';
// import GeneralDisplay from '@/components/general/GeneralDisplay.vue';

import type { Race } from '@/global-types';

export interface Props {
  racialData: Race;
}
const componentProps = withDefaults(defineProps<Props>(), {});
</script>

<template>
  <section v-if="componentProps.racialData?.racialTraits" class="racial-traits-area">
    <DescriptionDisplay :description="(componentProps.racialData?.description as string)" />

    <!-- <GeneralDisplay :label="$t('general_labels.size', 1)" :message="componentProps.racialData.racialTraits.size" /> -->
    <GeneralTitleTextbodyDisplay
      :title="$t('general_labels.size', 1)"
      :textbody="(componentProps.racialData.racialTraits.size as string)"
    />

    <!-- <GeneralDisplay
      v-for="(stat, index) in stats"
      :key="`stats-${index}`"
      :label="$t(`stats.${stat[0]}`)"
      :message="`${stat[1] > 0 ? '+' : ''}${stat[1]}`"
      messageLarge
    />

    <GeneralDisplay
      v-for="(skill, index) in skills"
      :key="`skills-${index}`"
      :label="$t(`skills.${skill[0]}`)"
      :message="`+${skill[1]}`"
      messageLarge
    />

    <GeneralDisplay
      :label="$t('general_labels.speed', 1)"
      :message="componentProps.racialData.racialTraits.speed"
    />

    <GeneralDisplay
      v-for="(item, index) in generalTraits"
      :key="`general-items-${index}`"
      :label="item[1].title"
      :message="item[1].value"
      :messageDescription="item[1].description"
    />

    <GeneralDisplay
      :label="$t('general_labels.proficiency', 2)"
      :messageList="proficiencies"
      :messageListNA="!proficiencies.length"
    />

    <GeneralDisplay
      :label="$t('general_labels.advantages')"
      :messageList="advantages"
      :messageListNA="!advantages.length"
    />

    <GeneralDisplay
      :label="$t('general_labels.disadvantages')"
      :messageList="disadvantages"
      :messageListNA="!disadvantages.length"
    />

    <GeneralDisplay
      :label="$t('general_labels.resistance', 2)"
      :messageList="resistances"
      :messageListNA="!resistances.length"
    />

    <GeneralDisplay :label="$t('general_labels.language', 2)" :messageList="languages" />

    <GeneralDisplay
      v-if="spells.length"
      :label="$t('general_labels.spells')"
      :messageList="spells"
      messageListDisplayValue="name"
    /> -->
  </section>
</template>

<style lang="scss" scoped>
// .racial-traits-area {
//   display: flex;
//   justify-content: center;
//   flex-wrap: wrap;

//   ::v-deep div {
//     margin: 12px;
//   }
// }
</style>
