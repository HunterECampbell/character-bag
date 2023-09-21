<script lang="ts" setup>
import { useI18n } from 'vue-i18n';

import MyCarousel from '@/components/my-components/MyCarousel.vue';

const { t } = useI18n();

const tabLabels = [
  t('character_sheet.spells.spell_carousel.cantrips')[0],
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
];
</script>

<template>
  <MyCarousel :tab-labels="tabLabels">
    <template #slot-C>slot C</template>
    <template #slot-1>slot 1</template>
    <template #slot-2>slot 2</template>
    <template #slot-3>slot 3</template>
    <template #slot-4>slot 4</template>
    <template #slot-5>slot 5</template>
    <template #slot-6>slot 6</template>
    <template #slot-7>slot 7</template>
    <template #slot-8>slot 8</template>
    <template #slot-9>slot 9</template>
  </MyCarousel>
</template>

<style lang="scss" scoped></style>
