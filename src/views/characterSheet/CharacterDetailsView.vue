<script lang="ts" setup>
import NameAndXP from '@/components/character-sheet/NameAndXP.vue';
import RacialTraits from '@/components/character-sheet/RacialTraits.vue';
import ClassFeatures from '@/components/character-sheet/ClassFeatures.vue';
import DescriptionArea from '@/components/character-sheet/description/DescriptionArea.vue';

import MyDivider from '@/components/my-components/MyDivider.vue';
</script>

<template>
  <div id="character-details-view">
    <NameAndXP />
    <MyDivider />

    <RacialTraits />
    <MyDivider />

    <ClassFeatures />
    <MyDivider />

    <DescriptionArea />
    <MyDivider />
  </div>
</template>

<style lang="scss" scoped></style>
